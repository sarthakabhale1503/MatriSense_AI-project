import joblib
import pandas as pd
import os

# Load model globally to avoid reloading on every request
_model = None

def get_model():
    global _model
    if _model is None:
        model_path = os.path.join(os.path.dirname(__file__), "..", "models", "risk_model.pkl")
        if not os.path.exists(model_path):
            raise Exception("Model file not found. Please train the model first.")
        _model = joblib.load(model_path)
    return _model

def predict_risk(input_data: dict) -> dict:
    """
    Expects input_data dict with keys:
    - age (int)
    - blood_pressure (int, systolic)
    - hemoglobin (float)
    - blood_sugar (float)
    - weight (float)
    - pregnancy_week (int)
    """
    model = get_model()
    
    # Needs matching feature column order
    features = ["age", "blood_pressure", "hemoglobin", "blood_sugar", "weight", "pregnancy_week"]
    
    # Pre-process raw blood pressure string if passed from explicit payload directly
    bp_val = input_data.get("blood_pressure", 120)
    if isinstance(bp_val, str) and "/" in bp_val:
        try:
            bp_val = int(bp_val.split("/")[0])
        except:
            bp_val = 120
    input_data["blood_pressure"] = bp_val

    # Create DataFrame for prediction to avoid warnings and match feature names
    df = pd.DataFrame([{f: input_data.get(f, 0) for f in features}])
    
    prediction = model.predict(df)[0]
    probabilities = model.predict_proba(df)[0]
    
    # Map probabilities to classes
    classes = model.classes_
    prob_dict = {str(c): round(float(p), 4) for c, p in zip(classes, probabilities)}
    
    # Derive a simplified risk score (0 to 10) mostly for visual compat in frontend
    # If High Risk, base is 7-10. If Medium, 4-7. If Low, 0-4.
    score_mapping = {
        "High": 8.5,
        "Medium": 5.5,
        "Low": 2.0
    }
    
    return {
        "risk_level": prediction,
        "probabilities": prob_dict,
        "score": score_mapping.get(prediction, 5.0)
    }
