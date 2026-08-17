from fastapi import APIRouter
from app.schemas.career import CareerRequest
from app.ai.agent import ask_ai

router = APIRouter(
    prefix="/career",
    tags=["Career"]
)

@router.post("/advice")
def advice(request: CareerRequest):

    prompt = f"""
    Give detailed career advice for:

    {request.goal}
    """

    return {
        "advice": ask_ai(prompt)
    }