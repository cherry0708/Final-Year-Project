# ML API Setup and Startup Steps

## Step 1: Fix and Install Dependencies (Current)
- Fixed `requirements.txt` with proper ML deps + FastAPI/uvicorn
- Run: `cd sign/ml && .venv\\Scripts\\activate && pip install -r requirements.txt`

## Step 2: Start ML API Server
- From `sign/ml`: `uvicorn api:app --reload --port 8000`
- Test: http://localhost:8000/

## Step 3: Start Backend (Node.js)
- From `sign/backend`: `npm install && npm start`
- Runs on http://localhost:5000

## Step 4: Start Frontend
- From `sign/frontend`: `npm install && npm start`
- Runs on http://localhost:3000

## Step 5: Test ML API
- POST http://localhost:8000/start_detection (body: {"language": "ASL"})
- GET http://localhost:8000/detection_status
- GET http://localhost:8000/get_detected_text

**Progress: Step 1 ready. Proceed to install?**

