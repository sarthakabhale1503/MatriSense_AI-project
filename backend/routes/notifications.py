from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import schemas
from ..models import notification, users
from ..database import get_db

router = APIRouter(tags=["notifications"])

@router.post("/send_notification", response_model=schemas.notification.Notification)
def send_notification(notif: schemas.notification.NotificationCreate, db: Session = Depends(get_db)):
    # check mother
    mother = db.query(users.Mother).filter(users.Mother.id == notif.mother_id).first()
    if not mother:
        raise HTTPException(status_code=404, detail="Mother not found")
        
    db_notif = notification.Notification(**notif.model_dump())
    db.add(db_notif)
    db.commit()
    db.refresh(db_notif)
    return db_notif

@router.get("/get_notifications/{mother_id}", response_model=List[schemas.notification.Notification])
def get_notifications(mother_id: int, db: Session = Depends(get_db)):
    return db.query(notification.Notification).filter(notification.Notification.mother_id == mother_id).order_by(notification.Notification.timestamp.desc()).all()
