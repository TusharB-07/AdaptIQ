from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from gemini_client import GeminiClient
import uvicorn
import os

app = FastAPI()
client = GeminiClient(api_key=os.getenv("GEMINI_API_KEY"))

class ChatRequest(BaseModel):
    message: str
    context: str = ""

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        response = await client.generate_response(request.message, request.context)
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/analyze-progress")
async def analyze_progress(data: dict):
    # Logic to analyze student progress and suggest learning paths
    prompt = f"Analyze this student data and suggest next steps: {data}"
    response = await client.generate_response(prompt)
    return {"analysis": response}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
