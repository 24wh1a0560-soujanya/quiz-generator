"""
AI-Powered Quiz Generator - Backend FastAPI Server
Extracts text from PowerPoint and generates AI-powered MCQs.
"""
import os
import uuid
import shutil
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

from services.ppt_parser import extract_text_from_pptx, get_slide_count
from services.quiz_generator import generate_quiz

load_dotenv()

app = FastAPI(
    title="AI Quiz Generator API",
    description="Upload PowerPoint files and generate AI-powered multiple choice quizzes",
    version="1.0.0"
)

# CORS - allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


# --- Request/Response Models ---

class QuizRequest(BaseModel):
    content: str
    difficulty: str = "medium"
    questionCount: int = 10


class QuizResponse(BaseModel):
    questions: list


# --- Endpoints ---

@app.get("/")
def root():
    return {"message": "AI Quiz Generator API is running", "version": "1.0.0"}


@app.post("/upload-ppt")
async def upload_ppt(file: UploadFile = File(...)):
    """
    Upload a PowerPoint file, extract text from all slides.
    
    Returns:
        - slideCount: Number of slides
        - content: Extracted text from all slides
    """
    # Validate file type
    if not file.filename.endswith(('.ppt', '.pptx')):
        raise HTTPException(
            status_code=400,
            detail="Invalid file format. Only .ppt and .pptx files are accepted."
        )
    
    # Save uploaded file
    file_id = str(uuid.uuid4())
    file_path = os.path.join(UPLOAD_DIR, f"{file_id}_{file.filename}")
    
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Extract text and slide count
        slide_count = get_slide_count(file_path)
        content = extract_text_from_pptx(file_path)
        
        return {
            "slideCount": slide_count,
            "content": content
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
    finally:
        # Clean up uploaded file
        if os.path.exists(file_path):
            os.remove(file_path)


@app.post("/generate-quiz", response_model=QuizResponse)
async def create_quiz(request: QuizRequest):
    """
    Generate multiple-choice questions from PowerPoint content.
    
    Args:
        content: Extracted slide text
        difficulty: "simple", "medium", or "complex"
        questionCount: Number of questions (5-30)
    
    Returns:
        List of question objects
    """
    # Validate difficulty
    valid_difficulties = ["simple", "medium", "complex"]
    if request.difficulty.lower() not in valid_difficulties:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid difficulty. Must be one of: {', '.join(valid_difficulties)}"
        )
    
    # Validate question count
    if request.questionCount < 5 or request.questionCount > 30:
        raise HTTPException(
            status_code=400,
            detail="Question count must be between 5 and 30."
        )
    
    # Validate content
    if not request.content or len(request.content.strip()) < 10:
        raise HTTPException(
            status_code=400,
            detail="Content is too short to generate questions. Please upload a valid PowerPoint file."
        )
    
    try:
        questions = generate_quiz(
            content=request.content,
            difficulty=request.difficulty,
            question_count=request.questionCount
        )
        
        return {"questions": questions}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Quiz generation failed: {str(e)}")


# Run with: uvicorn main:app --reload --port 8000
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)