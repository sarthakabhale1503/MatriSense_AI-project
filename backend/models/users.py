from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    role = Column(String) # Mother, ASHA Worker, Government Officer
    phone = Column(String, unique=True, index=True)

    mother_profile = relationship("Mother", back_populates="user", uselist=False)

class Mother(Base):
    __tablename__ = "mothers"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    age = Column(Integer)
    village = Column(String, index=True)
    blood_group = Column(String)

    user = relationship("User", back_populates="mother_profile")
    pregnancies = relationship("Pregnancy", back_populates="mother")
    notifications = relationship("Notification", back_populates="mother")
