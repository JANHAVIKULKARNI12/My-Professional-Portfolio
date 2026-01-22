from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Professional Data Store
RESUME_DATA = {
    "education": "Master of Science in Artificial Intelligence, specializing in Neural Architectures.",
    "skills": "Python (PyTorch, TensorFlow), Next.js, FastAPI, and Generative AI.",
    "projects": "Autonomous agents, scalable deep learning pipelines, and full-stack AI integrations."
}

class ChatRequest(BaseModel):
    message: str

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    msg = request.message.lower()
    
    if "education" in msg or "masters" in msg:
        return {"response": f"Janhavi's credentials: {RESUME_DATA['education']}"}
    elif "skills" in msg or "tech" in msg:
        return {"response": f"Her tech stack includes: {RESUME_DATA['skills']}"}
    
    return {"response": "I am Janhavi's AI agent. Ask me about her MS research or technical skills!"}