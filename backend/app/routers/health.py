
from fastapi import APIRouter
from sqlalchemy import text

from app.core.database import engine

router = APIRouter(
    prefix="/health",
    tags=["Health"]
)


@router.get("/db")
def check_database():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {"database": "connected"}

    except Exception as e:
        return {"database": "error", "details": str(e)}
