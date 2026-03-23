from fastapi import FastAPI
from routes import jobs

app = FastAPI()

app.include_router(jobs.router)

@app.get("/")
def root():
    return {"message": "JobTrack API Running"}