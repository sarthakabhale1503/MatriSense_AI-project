from pydantic import BaseModel
from typing import List, Optional

# Mother Schemas
class MotherBase(BaseModel):
    age: int
    village: str
    blood_group: str

class MotherCreate(MotherBase):
    pass

class Mother(MotherBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

# User Schemas
class UserBase(BaseModel):
    name: str
    role: str
    phone: str

class UserCreate(UserBase):
    mother_profile: Optional[MotherCreate] = None

class User(UserBase):
    id: int
    mother_profile: Optional[Mother] = None

    class Config:
        from_attributes = True
