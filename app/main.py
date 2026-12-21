
from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime, timezone

app = FastAPI(
    title="OMAR AI",
    description="Free Local AI System",
    version="0.1.0"
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "name": "OMAR AI",
        "status": "online",
        "version": "0.1.0",
        "mode": "free-local"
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

    return {
        "name": "OMAR AI",
        "received": message,
        "response": "OMAR AI Core is initializing...",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }
