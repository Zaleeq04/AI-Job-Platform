from fastapi import APIRouter

from app.ai.agent import ask_ai
from app.schemas.ai import AIRequest

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


@router.post("/chat")
def chat(request: AIRequest):

    answer = ask_ai(request.message)

    return {
        "answer": answer
    }