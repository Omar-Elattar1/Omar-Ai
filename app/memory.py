
import json
from pathlib import Path
from datetime import datetime, timezone

MEMORY_FILE = Path(__file__).parent / "memory.json"


def load_memory():
    if not MEMORY_FILE.exists():
        return []

    try:
        with open(MEMORY_FILE, "r", encoding="utf-8") as file:
            return json.load(file)
    except (json.JSONDecodeError, OSError):
        return []


def save_memory(memories):
    with open(MEMORY_FILE, "w", encoding="utf-8") as file:
        json.dump(
            memories,
            file,
            ensure_ascii=False,
            indent=4
        )


def remember(content):
    memories = load_memory()

    entry = {
        "content": content,
        "created_at": datetime.now(timezone.utc).isoformat()
    }

    memories.append(entry)
    save_memory(memories)

    return entry


def recall():
    return load_memory()


def forget_all():
    save_memory([])
    return True
