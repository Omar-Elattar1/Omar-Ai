
import json
import os
import tempfile
import threading

from pathlib import Path
from datetime import datetime, timezone


MEMORY_FILE = Path(__file__).parent / "memory.json"

# Prevent simultaneous memory operations inside the same process.
_MEMORY_LOCK = threading.RLock()


def validate_memories(memories):
    if not isinstance(memories, list):
        raise ValueError("Memory data must be a list.")

    for item in memories:
        if not isinstance(item, dict):
            raise ValueError("Invalid memory entry.")

        if not isinstance(item.get("content"), str):
            raise ValueError("Memory content must be text.")

    return memories


def load_memory():
    with _MEMORY_LOCK:
        if not MEMORY_FILE.exists():
            return []

        try:
            with open(MEMORY_FILE, "r", encoding="utf-8") as file:
                memories = json.load(file)

            return validate_memories(memories)

        except json.JSONDecodeError as error:
            raise RuntimeError(
                "Memory file contains invalid JSON. "
                "Original data was preserved."
            ) from error

        except OSError as error:
            raise RuntimeError(
                "Could not read memory file."
            ) from error


def save_memory(memories):
    validate_memories(memories)

    with _MEMORY_LOCK:
        MEMORY_FILE.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        temp_path = None

        try:
            with tempfile.NamedTemporaryFile(
                mode="w",
                encoding="utf-8",
                dir=MEMORY_FILE.parent,
                delete=False,
                suffix=".tmp"
            ) as file:

                temp_path = Path(file.name)

                json.dump(
                    memories,
                    file,
                    ensure_ascii=False,
                    indent=4
                )

                file.flush()
                os.fsync(file.fileno())

            os.replace(temp_path, MEMORY_FILE)

        except OSError as error:
            if temp_path and temp_path.exists():
                temp_path.unlink()

            raise RuntimeError(
                "Could not save memory."
            ) from error

    return True


def remember(content):
    if not isinstance(content, str):
        raise ValueError("Memory content must be text.")

    content = content.strip()

    if not content:
        raise ValueError("Memory content cannot be empty.")

    with _MEMORY_LOCK:
        memories = load_memory()

        entry = {
            "content": content,
            "created_at": datetime.now(
                timezone.utc
            ).isoformat()
        }

        memories.append(entry)
        save_memory(memories)

        return entry


def recall():
    with _MEMORY_LOCK:
        return load_memory()


def forget_all():
    with _MEMORY_LOCK:
        save_memory([])

    return True
