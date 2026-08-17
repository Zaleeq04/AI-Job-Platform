from fastapi import APIRouter
from app.schemas.interview import InterviewRequest
from app.ai.agent import ask_ai

router = APIRouter(
    prefix="/interview",
    tags=["Interview"]
)

@router.post("/practice")
def practice(request: InterviewRequest):

    prompt = f"""
    Pretend you are interviewing someone for a

    {request.role}

    Ask the first interview question only.
    """

    return {
        "question": ask_ai(prompt)
    }