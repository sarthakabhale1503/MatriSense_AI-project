from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.exceptions import HTTPException
import os
from .database import engine, Base, SessionLocal
from .routes import mothers, health, notifications, dashboard, chat
from .utils.seed_data import seed_database
import contextlib

@contextlib.asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup event: create tables and seed db
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    seed_database(db)
    db.close()
    yield
    # Shutdown event
    pass

app = FastAPI(title="MatriSense AI Backend", lifespan=lifespan)

# Setup CORS
origins = [
    "http://localhost",
    "http://localhost:5173", # standard Vite dev server
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(mothers.router)
app.include_router(health.router)
app.include_router(notifications.router)
app.include_router(dashboard.router)
app.include_router(chat.router)

dist_path = os.path.join(os.path.dirname(__file__), "..", "dist")

@app.exception_handler(404)
async def custom_404_handler(request: Request, exc: HTTPException):
    # To support React Router, return index.html for undefined generic paths.
    # API endpoints will still return 404 JSON natively if matched inside their routers.
    index_path = os.path.join(dist_path, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return JSONResponse(status_code=404, content={"message": "Frontend not built"})

# Mount the static directory. Must be at the bottom so it doesn't override API routes.
if os.path.exists(dist_path):
    app.mount("/", StaticFiles(directory=dist_path, html=True), name="static")

