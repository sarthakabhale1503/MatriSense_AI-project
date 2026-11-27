from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from ..database import Base

class Pregnancy(Base):
    __tablename__ = "pregnancies"

    id = Column(Integer, primary_key=True, index=True)
    mother_id = Column(Integer, ForeignKey("mothers.id"))
    start_date = Column(DateTime, default=datetime.utcnow)
    pregnancy_week = Column(Integer, default=0)
    status = Column(String, default="active") # active, completed, aborted

    mother = relationship("Mother", back_populates="pregnancies")
    health_records = relationship("HealthRecord", back_populates="pregnancy")
    risk_prediction = relationship("RiskPrediction", back_populates="pregnancy", uselist=False)


class HealthRecord(Base):
    __tablename__ = "health_records"

    id = Column(Integer, primary_key=True, index=True)
    pregnancy_id = Column(Integer, ForeignKey("pregnancies.id"))
    bp = Column(String)   # format: systolic/diastolic, e.g. "120/80"
    hemoglobin = Column(Float)
    blood_sugar = Column(Float)
    weight = Column(Float)
    temperature = Column(Float)
    date = Column(DateTime, default=datetime.utcnow)

    pregnancy = relationship("Pregnancy", back_populates="health_records")


class RiskPrediction(Base):
    __tablename__ = "risk_predictions"

    id = Column(Integer, primary_key=True, index=True)
    pregnancy_id = Column(Integer, ForeignKey("pregnancies.id"))
    risk_level = Column(String) # High, Medium, Low
    score = Column(Float)
    
    pregnancy = relationship("Pregnancy", back_populates="risk_prediction")
