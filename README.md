# AI Music Focus Group

This is a full-stack project I built to help music producers get structured feedback on their tracks. It uses an AI "Focus Group" (multiple LLM agents) to analyze a song from different professional perspectives.

## Why I built this
Most AI music tools just give a general opinion. I wanted to build something that could:
1. "Listen" to the actual technical data of an audio file (not just the name).
2. Provide specific, conflicting feedback from different personas (like a DJ vs. an Engineer).
3. Store everything in a real database so producers can track their progress.

## The Technical Part

### Backend (Python & FastAPI)
- **Multi-Agent Logic:** I used `asyncio` to trigger 3 separate OpenAI calls at the same time. This keeps the app fast.
- **Data Validation:** I used Pydantic schemas to force the AI to return strict JSON. This ensures the frontend doesn't crash when reading AI responses.
- **Audio Analysis:** I integrated `Librosa` to extract the BPM, loudness, and frequency data from the uploaded file. This data is passed to the AI so its feedback is based on the actual audio.
- **Database:** PostgreSQL stores the track history and the individual agent reviews using a one-to-many relationship.

### Frontend (Next.js & Tailwind)
- **Dashboard:** A clean UI to see all past analyses and their average scores.
- **Dynamic Routing:** Clicking a track opens a specific report page for that ID using Next.js App Router.
- **State Management:** Used React hooks (`useState`, `useEffect`) to handle file uploads and fetch data from the FastAPI server.

## How to run it

### 1. Backend
1. Go to the `backend` folder.
2. Create a `.env` file with your `OPENAI_API_KEY` and `DATABASE_URL`.
3. Install dependencies: `pip install -r requirements.txt`.
4. Run: `uvicorn main:app --reload`.

### 2. Frontend
1. Go to the `frontend` folder.
2. Install dependencies: `npm install`.
3. Run: `npm run dev`.

## Challenges I Solved
- **AI Hallucinations:** Initially, the AI would guess what the song sounded like. I solved this by adding an audio-processing layer with Librosa to give the AI real facts before it speaks.
- **Database Connection:** Set up a custom PostgreSQL user and used SQLAlchemy to manage relational data between tracks and feedback.
- **CORS:** Configured FastAPI middleware to allow the Next.js frontend to securely talk to the backend.