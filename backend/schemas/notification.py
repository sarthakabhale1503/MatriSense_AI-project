from pydantic import BaseModel
from datetime import datetime

class NotificationBase(BaseModel):
    message: str
    type: str

class NotificationCreate(NotificationBase):
    mother_id: int

class Notification(NotificationBase):
    id: int
    mother_id: int
    timestamp: datetime

    class Config:
        from_attributes = True
