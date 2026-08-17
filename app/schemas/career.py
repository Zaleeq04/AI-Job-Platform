from pydantic import BaseModel

class CareerRequest(BaseModel):
    goal: str