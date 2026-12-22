from pathlib import Path
from datetime import datetime, timezone

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel

from .memory import remember, recall


BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"

app = FastAPI(
    title="OMAR AI",
    description="Free Local AI System",
    version="0.3.0"
)

app.mount(
    "/static",
    StaticFiles(directory=str(FRONTEND_DIR)),
    name="static"
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.post("/chat")
def chat(data: ChatRequest):
    message = data.message.strip()

    if not message:
        return {"error": "Empty message"}

    saved_memory = remember(message)
    memories = recall()

    return {
        "name": "OMAR AI",
        "received": message,
        "saved": True,
        "memory_count": len(memories),
        "latest_memory": saved_memory,
        "response": "OMAR AI Core is initializing...",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/memory")
def get_memory():
    memories = recall()

    return {
        "memory_count": len(memories),
        "memories": memories
    }
