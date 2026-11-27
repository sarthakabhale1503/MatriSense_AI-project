from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import schemas
from ..models import health
from ..database import get_db
from ..ml.predict import predict_risk

router = APIRouter(tags=["health"])

@router.post("/predict_risk", response_model=schemas.health.PredictRiskOutput)
def calculate_risk(input_data: schemas.health.PredictRiskInput):
    try:
        prediction = predict_risk(input_data.model_dump())
        return schemas.health.PredictRiskOutput(
            risk_level=prediction["risk_level"],
            probabilities=prediction["probabilities"],
            score=prediction["score"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/add_health_record")
def add_health_record(record: schemas.health.HealthRecordCreate, db: Session = Depends(get_db)):
    # Verify pregnancy exists
    pregnancy = db.query(health.Pregnancy).filter(health.Pregnancy.id == record.pregnancy_id).first()
    if not pregnancy:
        raise HTTPException(status_code=404, detail="Pregnancy not found")
        
    db_record = health.HealthRecord(**record.model_dump())
    db.add(db_record)
    db.commit()
    db.refresh(db_record)
    
    # ML Risk Calculation 
    bp_sys = 120
    if "/" in record.bp:
        try:
            bp_sys = int(record.bp.split("/")[0])
        except:
            pass
            
    # Combine historical context via related models (assuming pregnancy.mother exists)
    ml_input = {
        "age": pregnancy.mother.age if pregnancy.mother else 25,
        "blood_pressure": bp_sys,
        "hemoglobin": record.hemoglobin,
        "blood_sugar": record.blood_sugar,
        "weight": record.weight,
        "pregnancy_week": pregnancy.pregnancy_week
    }
    
    prediction = predict_risk(ml_input)
    risk_level = prediction["risk_level"]
    score = prediction["score"]
        
    db_risk = db.query(health.RiskPrediction).filter(health.RiskPrediction.pregnancy_id == record.pregnancy_id).first()
    if not db_risk:
        db_risk = health.RiskPrediction(pregnancy_id=record.pregnancy_id, risk_level=risk_level, score=score)
        db.add(db_risk)
    else:
        db_risk.risk_level = risk_level
        db_risk.score = score
        
    db.commit()
    
    # Return both the record and the new AI-driven risk
    response_data = schemas.health.HealthRecord.model_validate(db_record).model_dump()
    response_data["risk_level"] = risk_level
    response_data["risk_score"] = score
    
    return response_data

@router.delete("/delete_health_record/{record_id}")
def delete_health_record(record_id: int, db: Session = Depends(get_db)):
    record = db.query(health.HealthRecord).filter(health.HealthRecord.id == record_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
        
    db.delete(record)
    db.commit()
    return {"message": "Health record deleted successfully"}
