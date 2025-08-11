from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.config import settings
from auth.routers import router as auth_router
from users.routers import router as users_router
from misc.routers import router as misc_router

app = FastAPI(title="RR + FastAPI JP Starter")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_ORIGIN, "http://localhost:5173", "https://localhost"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(users_router)
app.include_router(misc_router)

@app.get("/healthz")
def healthz():
    return {"ok": True}
