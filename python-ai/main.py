from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
from career_model import generate_career_report

app = FastAPI(title="OneStop AI Career Service")

class EducationInput(BaseModel):
    currentLevel: Optional[str] = None
    fieldOfStudy: Optional[str] = None
    college: Optional[str] = None

class CareerGoalsInput(BaseModel):
    workStyle: Optional[str] = None
    industry: Optional[str] = None
    experienceLevel: Optional[str] = None

class ProfileRequest(BaseModel):
    education: Optional[EducationInput] = None
    interests: List[str] = []
    skills: List[str] = []
    careerGoals: Optional[CareerGoalsInput] = None

@app.get("/")
def read_root():
    return {"status": "AI Service is running"}

@app.post("/analyze")
def analyze_profile(request: ProfileRequest):
    # Pass structured data to our mock AI engine
    report = generate_career_report(
        interests=request.interests,
        skills=request.skills,
        careerGoals=request.careerGoals
    )
    return report

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.1", port=8000)
