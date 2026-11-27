from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

class RiskPredictionBase(BaseModel):
    risk_level: str
    score: float

class RiskPrediction(RiskPredictionBase):
    id: int
    pregnancy_id: int

    class Config:
        from_attributes = True

class HealthRecordBase(BaseModel):
    bp: str
    hemoglobin: float
    blood_sugar: float
    weight: float
    temperature: float

class HealthRecordCreate(HealthRecordBase):
    pregnancy_id: int

class HealthRecord(HealthRecordBase):
    id: int
    pregnancy_id: int
    date: datetime

    class Config:
        from_attributes = True

class PregnancyBase(BaseModel):
    pregnancy_week: int
    status: str

class PregnancyCreate(PregnancyBase):
    mother_id: int

class Pregnancy(PregnancyBase):
    id: int
    mother_id: int
    start_date: datetime
    health_records: List[HealthRecord] = []
    risk_prediction: Optional[RiskPrediction] = None

    class Config:
        from_attributes = True

class PredictRiskInput(BaseModel):
    age: int
    blood_pressure: str = Field(description="Blood pressure in format systolic/diastolic, e.g., '120/80'")
    hemoglobin: float
    blood_sugar: float
    weight: float
    pregnancy_week: int

class PredictRiskOutput(BaseModel):
    risk_level: str
    probabilities: Dict[str, float]
    score: float
