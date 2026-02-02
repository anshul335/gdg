"""FastAPI backend for GDG Viva event admin panel."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.events import router as events_router

app = FastAPI(
    title="Viva GDG Events API",
    version="1.0.0",
    description="Backend API for event management with notification support",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(events_router, tags=["events"])


@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "viva-gdg-events-api"}


@app.get("/")
async def root():
    return {
        "message": "Viva GDG Events API",
        "version": "1.0.0",
        "docs": "/docs",
    }
