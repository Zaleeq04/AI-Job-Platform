from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def home():
    return {
        "message": "AI Job Platform Backend Running 🚀"
    }