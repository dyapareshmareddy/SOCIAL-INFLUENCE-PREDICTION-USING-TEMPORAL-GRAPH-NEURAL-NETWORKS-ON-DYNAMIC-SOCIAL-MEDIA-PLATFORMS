Python 3.12.4 (tags/v3.12.4:8e8a4ba, Jun  6 2024, 19:30:16) [MSC v.1940 64 bit (AMD64)] on win32
Type "help", "copyright", "credits" or "license()" for more information.
# FastAPI backend that accepts dataset upload, starts training (mock), and reports status
import shutil
import threading
import time


app = FastAPI()


app.add_middleware(
CORSMiddleware,
allow_origins=["*"],
allow_credentials=True,
allow_methods=["*"],
allow_headers=["*"],
)
... 
... 
... JOBS = {}
... UPLOAD_DIR = "./uploads"
... os.makedirs(UPLOAD_DIR, exist_ok=True)
... 
... 
... def mock_train(job_id, filepath, embedding_dim, time_window):
... try:
... total = 30
... for i in range(total):
... JOBS[job_id]["progress"] = int((i / total) * 100)
... time.sleep(0.8)
... JOBS[job_id]["progress"] = 100
... JOBS[job_id]["status"] = "completed"
... JOBS[job_id]["metrics"] = {
... "accuracy": round(0.86 + 0.06 * (hash(job_id) % 10) / 10, 3),
... "f1": round(0.82 + 0.07 * (hash(job_id) % 10) / 10, 3),
... "auc": round(0.89 + 0.05 * (hash(job_id) % 10) / 10, 3),
... "map": round(0.8 + 0.06 * (hash(job_id) % 10) / 10, 3)
... }
... except Exception as e:
... JOBS[job_id]["status"] = "failed"
... JOBS[job_id]["error"] = str(e)
... 
... 
... @app.post("/api/upload")
... async def upload(file: UploadFile = File(...), embedding_dim: int = Form(128), time_window: int = Form(12)):
... job_id = str(uuid.uuid4())
... dest = os.path.join(UPLOAD_DIR, f"{job_id}.csv")
... with open(dest, "wb") as buffer:
... shutil.copyfileobj(file.file, buffer)
... JOBS[job_id] = {"status": "running", "progress": 0, "metrics": {}}
... thread = threading.Thread(target=mock_train, args=(job_id, dest, embedding_dim, time_window))
... thread.start()
... return JSONResponse({"job_id": job_id})
... 
... 
... @app.get("/api/status/{job_id}")
... async def status(job_id: str):
... job = JOBS.get(job_id)
... if not job:
... return JSONResponse({"status": "not_found"}, status_code=404)
... return JSONResponse({"status": job["status"], "progress": job.get("progress", 0), "metrics": job.get("metrics", {})})
... 
... 
... @app.get("/api/predict")
... async def predict(u: str, v: str):
... prob = round(0.3 + (hash(u + v) % 70) / 100, 3)
