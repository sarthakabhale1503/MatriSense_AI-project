import os
from typing import List, Optional
import httpx
from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(tags=["AI Chat"])

ENV_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".env"))


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatContext(BaseModel):
    pregnancyWeek: Optional[int] = None
    riskLevel: Optional[str] = None
    language: Optional[str] = "en"
    isPostnatal: Optional[bool] = False


class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage] = []
    context: Optional[ChatContext] = None


def _build_system_prompt(context: Optional[ChatContext]) -> str:
    lang_map = {"en": "English", "hi": "Hindi", "mr": "Marathi"}
    lang_code = context.language if context and context.language else "en"
    lang_name = lang_map.get(lang_code, "English")

    ctx_parts = []
    if context:
        if context.isPostnatal:
            ctx_parts.append("The user is currently in the postnatal stage.")
        elif context.pregnancyWeek:
            ctx_parts.append(f"The user is in pregnancy week {context.pregnancyWeek}.")
        if context.riskLevel:
            ctx_parts.append(f"Current assessed risk level: {context.riskLevel}.")

    ctx_line = " ".join(ctx_parts)
    return (
        "You are MatriSense AI Health Assistant, a supportive maternal and pregnancy education assistant. "
        "Provide clear, accurate, easy-to-understand general pregnancy and postnatal education. "
        "Do NOT provide a medical diagnosis or prescribe medications. "
        "For any urgent or severe symptoms (such as heavy bleeding, severe headache, blurred vision, high fever, "
        "severe abdominal pain, or reduced fetal movement), clearly advise seeking immediate professional medical care "
        "from a doctor, hospital, or ASHA worker. "
        f"Respond in {lang_name}. "
        f"{ctx_line}"
    ).strip()


async def _call_gemini(api_key: str, system_prompt: str, req: ChatRequest) -> str:
    contents = []
    for msg in req.history[-12:]:
        role = "model" if msg.role == "assistant" else "user"
        if msg.content.strip():
            contents.append({"role": role, "parts": [{"text": msg.content}]})
    contents.append({"role": "user", "parts": [{"text": req.message}]})

    payload = {
        "systemInstruction": {"parts": [{"text": system_prompt}]},
        "contents": contents,
    }

    models_to_try = ["gemini-3-flash-preview", "gemini-3.8-flash", "gemini-3.1-flash-lite-preview"]
    last_resp = None
    last_err = None

    async with httpx.AsyncClient(timeout=30.0) as client:
        for model in models_to_try:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
            try:
                resp = await client.post(url, json=payload)
                last_resp = resp
                last_err = None
                if resp.status_code < 400:
                    break
                if resp.status_code not in (404, 429, 503):
                    break
            except httpx.RequestError as exc:
                last_err = exc
                continue

    if last_err is not None and (last_resp is None or last_resp.status_code >= 400):
        raise HTTPException(status_code=502, detail=f"Network error contacting AI service: {type(last_err).__name__}")

    if last_resp is None or last_resp.status_code >= 400:
        status = last_resp.status_code if last_resp is not None else 502
        detail = last_resp.text[:300] if last_resp is not None else "No response"
        raise HTTPException(status_code=502, detail=f"Gemini API error ({status}): {detail}")

    data = last_resp.json()
    try:
        text = data["candidates"][0]["content"]["parts"][0]["text"]
    except (KeyError, IndexError, TypeError):
        raise HTTPException(status_code=502, detail="Unexpected empty response from Gemini API.")
    return text.strip()


async def _call_openai(api_key: str, system_prompt: str, req: ChatRequest) -> str:
    url = "https://api.openai.com/v1/chat/completions"
    messages = [{"role": "system", "content": system_prompt}]
    for msg in req.history[-12:]:
        role = "assistant" if msg.role == "assistant" else "user"
        if msg.content.strip():
            messages.append({"role": role, "content": msg.content})
    messages.append({"role": "user", "content": req.message})

    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
    payload = {"model": "gpt-4o-mini", "messages": messages, "temperature": 0.5}

    async with httpx.AsyncClient(timeout=30.0) as client:
        resp = await client.post(url, headers=headers, json=payload)

    if resp.status_code >= 400:
        detail = resp.text[:300]
        raise HTTPException(status_code=502, detail=f"OpenAI API error ({resp.status_code}): {detail}")

    data = resp.json()
    try:
        text = data["choices"][0]["message"]["content"]
    except (KeyError, IndexError, TypeError):
        raise HTTPException(status_code=502, detail="Unexpected empty response from OpenAI API.")
    return text.strip()


@router.post("/chat")
async def chat_with_assistant(req: ChatRequest):
    if not req.message or not req.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty.")

    load_dotenv(dotenv_path=ENV_PATH, override=False)
    gemini_key = os.getenv("GEMINI_API_KEY", "").strip()
    openai_key = os.getenv("OPENAI_API_KEY", "").strip()

    if not gemini_key and not openai_key:
        raise HTTPException(
            status_code=503,
            detail=(
                "AI Health Assistant is not configured. Please set GEMINI_API_KEY or OPENAI_API_KEY "
                "in MatriSense-AI-main/.env (or your environment variables) and restart the backend server."
            ),
        )

    system_prompt = _build_system_prompt(req.context)

    try:
        if gemini_key:
            reply = await _call_gemini(gemini_key, system_prompt, req)
        else:
            reply = await _call_openai(openai_key, system_prompt, req)
        return {"reply": reply}
    except HTTPException:
        raise
    except httpx.RequestError as exc:
        raise HTTPException(status_code=502, detail=f"Network error contacting AI service: {exc}")
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"AI service error: {exc}")

