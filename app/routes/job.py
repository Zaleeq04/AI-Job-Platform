from fastapi import APIRouter
from app.schemas.job import JobMatchRequest
from app.ai.agent import ask_ai

router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)

@router.post("/match")
def match(request: JobMatchRequest):

    prompt = f"""
    Compare this CV against this job.

    Give:

    Match %
    Missing Skills
    Strengths
    Recommendation

    Resume:

    {request.resume}

    Job Description:

    {request.job_description}
    """

    return {
        "result": ask_ai(prompt)
    }