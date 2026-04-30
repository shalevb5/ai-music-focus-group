from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session, joinedload 
from audio_analyzer import analyze_audio_file
import os
import shutil
import asyncio

# Import our database tools, models, AI logic, and schemas
from database import engine, get_db
import models
from ai_agent import get_agent_feedback
from schemas import FocusGroupResult, AgentFeedback
from prompts import PERSONAS

# Create the database tables if they don't exist
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Music Focus Group API",
    description="API for analyzing music tracks with AI personas."
)

# 1. Define which "origins" (websites) are allowed to talk to this API
origins = [
    "http://localhost:3000",
    "localhost:3000"
]

# 2. Add the CORS middleware to the app
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"], # Allow all headers
)

UPLOAD_DIR = "temp_uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Music Focus Group API!"}

# --- UPDATED POST ROUTE ---
@app.post("/analyze-track/", response_model=FocusGroupResult)
async def analyze_track(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """
    Receives an audio file, runs it through the AI, and saves the results to PostgreSQL.
    """
    if not file.content_type.startswith("audio/"):
        raise HTTPException(status_code=400, detail="File must be an audio format.")

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")
    finally:
        file.file.close()

    track_name = os.path.splitext(file.filename)[0]
    audio_data = analyze_audio_file(file_path)
    
    tasks = []
    for persona_name in PERSONAS.keys():

        task = asyncio.to_thread(get_agent_feedback, persona_name, track_name, audio_data)
        tasks.append(task)
        
    print(f"Starting concurrent analysis for: {track_name}")
    results: list[AgentFeedback] = await asyncio.gather(*tasks)
    
    total_score = sum(feedback.overall_score for feedback in results)
    average_score = total_score / len(results)
    final_average = round(average_score, 1)

    db_track = models.Track(name=track_name, average_score=final_average)
    db.add(db_track)
    db.commit()
    db.refresh(db_track) # This gets the ID from Postgres

    # Create the Feedback records linked to the Track
    for feedback in results:
        db_feedback = models.Feedback(
            track_id=db_track.id,
            agent_persona=feedback.agent_persona,
            overall_score=feedback.overall_score,
            pros=feedback.pros,
            cons=feedback.cons,
            detailed_analysis=feedback.detailed_analysis
        )
        db.add(db_feedback)
    
    db.commit()
    print(f"Successfully saved {track_name} to the database!")

    # 3. Return the result
    return FocusGroupResult(
        track_name=track_name,
        average_score=final_average,
        individual_feedbacks=results
    )

# --- GET ROUTES ---
@app.get("/tracks/")
def get_all_tracks(db: Session = Depends(get_db)):
    return db.query(models.Track).all()

@app.get("/tracks/{track_id}")
def get_track_details(track_id: int, db: Session = Depends(get_db)):
    """
    Fetches a specific track and INCLUDES all of its AI feedback using joinedload.
    """
    track = db.query(models.Track).options(joinedload(models.Track.feedbacks)).filter(models.Track.id == track_id).first()
    
    if not track:
        raise HTTPException(status_code=404, detail="Track not found")
        
    return track