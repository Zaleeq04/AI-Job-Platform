from pydantic import BaseModel

class CoverLetterRequest(BaseModel):
    name: str
    company: str
    job: str