from fastapi import APIRouter
from database import supabase

router = APIRouter(prefix="/jobs", tags=["Jobs"])

# ✅ 1. Get all jobs
@router.get("/")
def get_jobs():
    response = supabase.table("jobs").select("*").order("created_at", desc=True).execute()
    return response.data


# ✅ 2. Update status
@router.patch("/{job_id}")
def update_status(job_id: str, status: str):
    response = supabase.table("jobs").update({
        "status": status
    }).eq("id", job_id).execute()

    return response.data


# ✅ 3. Update notes
@router.patch("/{job_id}/notes")
def update_notes(job_id: str, notes: str):
    response = supabase.table("jobs").update({
        "notes": notes
    }).eq("id", job_id).execute()

    return response.data