import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

def generate_synthetic_data(num_samples=2000):
    np.random.seed(42)
    
    # Generate random features
    age = np.random.randint(18, 45, num_samples)
    blood_pressure_sys = np.random.randint(90, 180, num_samples) # Systolic BP
    hemoglobin = np.round(np.random.uniform(6.0, 15.0, num_samples), 1)
    blood_sugar = np.random.randint(70, 200, num_samples)
    weight = np.round(np.random.uniform(40.0, 100.0, num_samples), 1)
    pregnancy_week = np.random.randint(4, 40, num_samples)

    df = pd.DataFrame({
        "age": age,
        "blood_pressure": blood_pressure_sys,
        "hemoglobin": hemoglobin,
        "blood_sugar": blood_sugar,
        "weight": weight,
        "pregnancy_week": pregnancy_week
    })

    # Apply labeling rules
    def determine_risk(row):
        # High Risk Conditions
        if row['blood_pressure'] > 140 or row['blood_sugar'] > 140 or row['hemoglobin'] < 8.0:
            return "High"
        # Medium Risk Conditions
        elif (120 <= row['blood_pressure'] <= 140) or (120 <= row['blood_sugar'] <= 140) or (8.0 <= row['hemoglobin'] <= 10.0):
            return "Medium"
        # Low Risk
        else:
            return "Low"

    df['risk_level'] = df.apply(determine_risk, axis=1)
    return df

def train_and_save_model():
    print("Generating synthetic data...")
    df = generate_synthetic_data(5000)
    
    X = df[["age", "blood_pressure", "hemoglobin", "blood_sugar", "weight", "pregnancy_week"]]
    y = df["risk_level"]

    print("Training RandomForestClassifier...")
    # Use class_weight to handle slight imbalances, though synthetic generic is fairly dense
    clf = RandomForestClassifier(n_estimators=100, random_state=42, class_weight="balanced")
    clf.fit(X, y)
    
    accuracy = clf.score(X, y)
    print(f"Training accuracy: {accuracy:.4f}")

    # Ensure models directory exists
    models_dir = os.path.join(os.path.dirname(__file__), "..", "models")
    os.makedirs(models_dir, exist_ok=True)
    
    model_path = os.path.join(models_dir, "risk_model.pkl")
    print(f"Saving model to {model_path}...")
    joblib.dump(clf, model_path)
    print("Done!")

if __name__ == "__main__":
    train_and_save_model()
