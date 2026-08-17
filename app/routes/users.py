from fastapi import APIRouter
from app.schemas.user import UserRegister

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)

@router.post("/register")
def register_user(user: UserRegister):
    return {
        "message": f"Welcome {user.name}!"
    }