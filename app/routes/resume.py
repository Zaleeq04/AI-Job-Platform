from fastapi import APIRouter
from app.schemas.resume import ResumeRequest
from app.ai.agent import ask_ai

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)

@router.post("/analyse")
def analyse_resume(request: ResumeRequest):

    prompt = f"""
You are an expert recruitment consultant.

Analyse this resume briefly.

Return ONLY these sections:

Summary (2 sentences)

Strengths (3 bullet points)

Weaknesses (3 bullet points)

Missing Skills (3 bullet points)

ATS Score: X/100

Resume:
{request.resume}
"""

    answer = ask_ai(prompt)

    return {
        "analysis": answer
    }