from pydantic import BaseModel

class JobMatchRequest(BaseModel):
    resume: str
    job_description: str