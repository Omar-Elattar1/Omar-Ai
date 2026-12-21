
from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime, timezone
import re
import math

from .memory import remember, recall

app = FastAPI(
    title="OMAR AI",
    description="Free Local AI System",
    version="0.3.0"
)


class ChatRequest(BaseModel):
    message: str


def tokenize(text):
    text = text.lower()

    words = re.findall(r"\w+", text, flags=re.UNICODE)

    stop_words = {
        "the", "and", "for", "with", "that",
        "this", "what", "when", "where", "how",
        "are", "was", "you", "your", "is",
        "في", "من", "على", "الى", "إلى",
        "عن", "انا", "أنا", "انت", "أنت",
        "هو", "هي", "ما", "ماذا", "هل",
        "كان", "كانت", "مع", "ده", "دي"
    }

    return [
        word for word in words
        if len(word) > 1 and word not in stop_words
    ]


def retrieve_memories(query, limit=3):

    memories = recall()

    query_words = set(tokenize(query))

    if not query_words:
        return []

    results = []

    for memory in memories:

        if not isinstance(memory, dict):
            continue

        content = memory.get("content", "")

        if not isinstance(content, str):
            continue

        memory_words = set(tokenize(content))

        if not memory_words:
            continue

        overlap = query_words.intersection(memory_words)

        if not overlap:
            continue

        score = len(overlap) / math.sqrt(
            len(query_words.union(memory_words))
        )

        results.append({
            "content": content,
            "created_at": memory.get("created_at"),
            "relevance": round(score, 4)
        })

    results.sort(
        key=lambda item: item["relevance"],
        reverse=True
    )

    return results[:limit]


@app.get("/")
def home():

    return {
        "name": "OMAR AI",
        "status": "online",
        "version": "0.3.0",
        "mode": "free-local",
        "memory": "enabled",
        "smart_retrieval": "enabled"
    }


@app.get("/health")
def health():

    return {
        "status": "healthy",
        "timestamp": datetime.now(
            timezone.utc
        ).isoformat()
    }


@app.post("/chat")
def chat(data: ChatRequest):

    message = data.message.strip()

    if not message:
        return {
            "error": "Empty message"
        }

    # Search old memories before saving
    relevant_memories = retrieve_memories(message)

    # Save the new message
    saved_memory = remember(message)

    # Count all stored memories
    memories = recall()

    return {
        "name": "OMAR AI",
        "received": message,
        "saved": True,
        "memory_count": len(memories),
        "latest_memory": saved_memory,
        "relevant_memory_count": len(relevant_memories),
        "relevant_memories": relevant_memories,
        "response": "OMAR AI Core is initializing...",
        "timestamp": datetime.now(
            timezone.utc
        ).isoformat()
    }


@app.get("/memory")
def get_memory():

    memories = recall()

    return {
        "memory_count": len(memories),
        "memories": memories
    }


@app.get("/memory/search")
def search_memory(q: str):

    if not q.strip():
        return {
            "error": "Empty search query"
        }

    results = retrieve_memories(q, limit=10)

    return {
        "query": q,
        "results_count": len(results),
        "results": results
    }
