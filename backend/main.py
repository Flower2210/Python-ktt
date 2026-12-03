import asyncio
import json

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sse_starlette.sse import EventSourceResponse

app = FastAPI(title="SSE Example")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/progress")
async def progress():
    async def events():
        steps = [20, 40, 60, 80, 100]
        for value in steps:
            await asyncio.sleep(1)
            yield {
                "event": "progress",
                "data": json.dumps({"value": value, "text": "Идёт загрузка"}),
            }
        yield {
            "event": "complete",
            "data": json.dumps({"value": 100, "text": "Готово"}),
        }

    return EventSourceResponse(events(), ping=60)
