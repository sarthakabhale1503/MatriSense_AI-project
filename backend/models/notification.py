from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from ..database import Base

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    mother_id = Column(Integer, ForeignKey("mothers.id"))
    message = Column(String)
    type = Column(String) # info, alert, reminder
    timestamp = Column(DateTime, default=datetime.utcnow)

    mother = relationship("Mother", back_populates="notifications")
