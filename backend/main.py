from datetime import datetime
from typing import Optional, List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="MEDI-CONNECT API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

# Demo storage for the starter project. Replace with PostgreSQL models and a database session.
appointments: List[dict] = []

class AppointmentCreate(BaseModel):
    hospital: str
    department: str
    doctor: str
    date: str
    time: str
    patient: str
    phone: str

@app.get("/api/health")
def health():
    return {"status": "ok", "database": "demo", "time": datetime.utcnow().isoformat()}

@app.get("/api/hospitals")
def hospitals():
    return [{"id": 1, "name": "National Hospital"}, {"id": 2, "name": "Bishkek City Hospital"}]

@app.post("/api/appointments", status_code=201)
def create_appointment(payload: AppointmentCreate):
    item = payload.model_dump()
    item["id"] = len(appointments) + 1
    item["status"] = "active"
    appointments.append(item)
    return item

@app.get("/api/appointments")
def list_appointments():
    return appointments

@app.delete("/api/appointments/{appointment_id}")
def cancel_appointment(appointment_id: int):
    for item in appointments:
        if item["id"] == appointment_id:
            item["status"] = "cancelled"
            return item
    raise HTTPException(status_code=404, detail="Appointment not found")
