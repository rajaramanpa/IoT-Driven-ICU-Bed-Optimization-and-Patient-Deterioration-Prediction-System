from pydantic import BaseModel
from datetime import datetime

class VitalCreate(BaseModel):
    patient_id: int
    heart_rate: float
    spo2: float
    resp_rate: float
    bp_sys: float
    bp_dia: float
    hrv: float
    age: int
    comorbidity_score: int

class PredictionResponse(BaseModel):
    risk_score: float
    risk_level: str
class PatientCreate(BaseModel):
    name: str
    age: int
    comorbidity_score: int

class PatientResponse(BaseModel):
    id: int
    name: str
    age: int
    comorbidity_score: int

    class Config:
        orm_mode = True
