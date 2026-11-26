import os
import tempfile

from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from rag import GEMINI_MODEL, RagEngine

load_dotenv()
MAX_PDF_BYTES = 20 * 1024 * 1024

app = FastAPI(title="College RAG Chat API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_URL", "http://localhost:5173")],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

engine = RagEngine()


@app.on_event("startup")
def preload():
    path = os.getenv("PDF_PATH")
    if path and os.path.exists(path):
        engine.index_pdf(path, os.path.basename(path))


class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=1000)


@app.get("/api/status")
def status():
    return {"model": GEMINI_MODEL, "embedding": "all-MiniLM-L6-v2", "vector_db": "FAISS", "document": engine.document}


@app.post("/api/upload")
async def upload(file: UploadFile = File(...)):
    if not (file.filename or "").lower().endswith(".pdf"):
        raise HTTPException(400, "Please upload a PDF file.")
    data = await file.read()
    if len(data) > MAX_PDF_BYTES:
        raise HTTPException(413, "PDF is larger than 20 MB.")
    if not data.startswith(b"%PDF"):
        raise HTTPException(400, "This file is not a valid PDF.")
    with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as tmp:
        tmp.write(data)
        path = tmp.name
    try:
        return engine.index_pdf(path, os.path.basename(file.filename))
    except ValueError as e:
        raise HTTPException(422, str(e))
    except Exception:
        raise HTTPException(422, "Could not read this PDF.")
    finally:
        os.remove(path)


@app.post("/api/chat")
def chat(req: ChatRequest):
    if engine.document is None:
        raise HTTPException(409, "Upload a PDF before asking questions.")
    sources = engine.retrieve(req.question.strip())
    if not sources:
        return {"answer": "The requested information is not available in the provided document.", "sources": []}
    try:
        answer = engine.answer(req.question.strip(), sources)
    except Exception:
        raise HTTPException(502, "The AI service is unavailable right now. Try again in a moment.")
    return {"answer": answer, "sources": sources}
