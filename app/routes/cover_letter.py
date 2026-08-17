from fastapi import APIRouter
from app.schemas.cover_letter import CoverLetterRequest
from app.ai.agent import ask_ai

router = APIRouter(
    prefix="/cover-letter",
    tags=["Cover Letter"]
)

@router.post("/generate")
def generate(request: CoverLetterRequest):

    prompt = f"""
    Write a professional cover letter.

    Name:
    {request.name}

    Company:
    {request.company}

    Job:
    {request.job}
    """

    return {
        "cover_letter": ask_ai(prompt)
    }