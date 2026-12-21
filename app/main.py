
from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime, timezone

from .memory import remember, recall

app = FastAPI(
    title="OMAR AI",
    description="Free Local AI System",
    version="0.2.0"
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "name": "OMAR AI",
        "status": "online",
        "version": "0.2.0",
        "mode": "free-local",
        "memory": "enabled"
    }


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
        return {
            "error": "Empty message"
        }

    # Save the new message
    saved_memory = remember(message)

    # Load previous memories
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
