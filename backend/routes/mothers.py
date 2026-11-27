from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import schemas
from ..models import users, health
from ..database import get_db

router = APIRouter(tags=["mothers"])

@router.post("/register_mother", response_model=schemas.users.User)
def register_mother(user_in: schemas.users.UserCreate, db: Session = Depends(get_db)):
    # Create user part
    db_user = users.User(name=user_in.name, role=user_in.role, phone=user_in.phone)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    # Create mother profile part if provided
    if user_in.mother_profile:
        db_mother = users.Mother(
            user_id=db_user.id,
            age=user_in.mother_profile.age,
            village=user_in.mother_profile.village,
            blood_group=user_in.mother_profile.blood_group
        )
        db.add(db_mother)
        db.commit()
        
        # Start a new pregnancy for the new mother automatically (optional logic, but helpful for simulation)
        db.refresh(db_mother)
        db_pregnancy = health.Pregnancy(mother_id=db_mother.id, status="active")
        db.add(db_pregnancy)
        db.commit()

    db.refresh(db_user)
    return db_user

@router.get("/get_mothers", response_model=List[schemas.users.Mother])
def get_mothers(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    mothers = db.query(users.Mother).offset(skip).limit(limit).all()
    return mothers

@router.get("/mother_details/{mother_id}")
def mother_details(mother_id: int, db: Session = Depends(get_db)):
    # Join necessary tables manually or just rely on relationships
    mother = db.query(users.Mother).filter(users.Mother.id == mother_id).first()
    if not mother:
        raise HTTPException(status_code=404, detail="Mother not found")
        
    return {
        "id": mother.id,
        "user_id": mother.user_id,
        "name": mother.user.name,
        "phone": mother.user.phone,
        "age": mother.age,
        "village": mother.village,
        "blood_group": mother.blood_group,
        "pregnancies": [
            {
                "id": p.id,
                "start_date": p.start_date,
                "pregnancy_week": p.pregnancy_week,
                "status": p.status,
                "risk_prediction": p.risk_prediction,
                "health_records": p.health_records
            } for p in mother.pregnancies
        ]
    }
