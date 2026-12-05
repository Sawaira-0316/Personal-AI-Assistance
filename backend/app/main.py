from fastapi import FastAPI

from app.routers.health import router as health_router
from app.routers.auth import router as auth_router


app = FastAPI(
    title="AI Assistant API",
    description="Backend API for our AI Assistant application",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "AI Assistant Backend is running!"
    }


app.include_router(health_router)
app.include_router(auth_router)