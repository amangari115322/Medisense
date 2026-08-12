import os
import redis
import logging
from pydantic import BaseModel

logger = logging.getLogger("whatsapp_bot")

redis_url = os.environ.get("REDIS_URL", "redis://localhost:6379")
r = None
try:
    r = redis.from_url(redis_url, decode_responses=True)
    # Test connection
    r.ping()
    logger.info("Connected to Redis successfully.")
except Exception as e:
    logger.warning(f"Failed to connect to Redis. Falling back to in-memory dictionary. Error: {e}")
    r = None

# Fallback memory
in_memory_db = {}

def save_message(user_id: str, role: str, message: str) -> None:
    """Save message to Redis or in-memory dict and limit to 10 recent messages."""
    key = f"chat:{user_id}"
    entry = f"{role}:{message}"
    
    if r:
        try:
            r.rpush(key, entry)
            r.ltrim(key, -10, -1)
            return
        except Exception as e:
            logger.error(f"Redis error: {e}")
            
    # Fallback
    if key not in in_memory_db:
        in_memory_db[key] = []
    in_memory_db[key].append(entry)
    in_memory_db[key] = in_memory_db[key][-10:]

def get_history(user_id: str) -> list:
    """Get conversation history from Redis or in-memory."""
    key = f"chat:{user_id}"
    if r:
        try:
            history = r.lrange(key, 0, -1)
            return history if history else []
        except Exception:
            pass
            
    return in_memory_db.get(key, [])

def clear_history(user_id: str) -> None:
    """Delete chat history for user."""
    key = f"chat:{user_id}"
    if r:
        try:
            r.delete(key)
            return
        except Exception:
            pass
            
    if key in in_memory_db:
        del in_memory_db[key]

