from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.home import router as home_router
from app.routes.users import router as users_router
from app.routes.ai import router as ai_router
from app.routes.resume import router as resume_router
from app.routes.cover_letter import router as cover_router
from app.routes.job import router as job_router
from app.routes.interview import router as interview_router
from app.routes.career import router as career_router

app = FastAPI(
    title="AI Job Platform API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(home_router)
app.include_router(users_router)
app.include_router(ai_router)
app.include_router(resume_router)
app.include_router(cover_router)
app.include_router(job_router)
app.include_router(interview_router)
app.include_router(career_router)