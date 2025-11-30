from fastapi import APIRouter, HTTPException, Depends, UploadFile, File
from typing import List, Optional
from models import Project, ProjectCreate, ProjectUpdate
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime, timezone
import base64
import uuid

router = APIRouter(prefix="/projects", tags=["projects"])

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Get all projects (public)
@router.get("/", response_model=List[Project])
async def get_projects(category: Optional[str] = None):
    query = {}
    if category:
        query["category"] = category
    
    projects = await db.projects.find(query, {"_id": 0}).sort("order", 1).to_list(100)
    return projects

# Get single project (public)
@router.get("/{project_id}", response_model=Project)
async def get_project(project_id: str):
    project = await db.projects.find_one({"id": project_id}, {"_id": 0})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

# Get categories (public)
@router.get("/categories/list")
async def get_categories():
    projects = await db.projects.find({}, {"_id": 0, "category": 1}).to_list(1000)
    categories = list(set([p["category"] for p in projects if "category" in p]))
    return {"categories": sorted(categories)}

# Create project (admin only - will add auth later)
@router.post("/", response_model=Project)
async def create_project(project_data: ProjectCreate):
    project_dict = project_data.model_dump()
    project = Project(**project_dict)
    
    project_to_insert = project.model_dump()
    project_to_insert["date_created"] = project_to_insert["date_created"].isoformat()
    
    await db.projects.insert_one(project_to_insert)
    return project

# Update project (admin only)
@router.put("/{project_id}", response_model=Project)
async def update_project(project_id: str, project_data: ProjectUpdate):
    update_data = {k: v for k, v in project_data.model_dump().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No data to update")
    
    result = await db.projects.update_one(
        {"id": project_id},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    
    updated_project = await db.projects.find_one({"id": project_id}, {"_id": 0})
    return updated_project

# Delete project (admin only)
@router.delete("/{project_id}")
async def delete_project(project_id: str):
    result = await db.projects.delete_one({"id": project_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    
    return {"message": "Project deleted successfully"}

# Upload image
@router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    # Read file content
    contents = await file.read()
    
    # Convert to base64
    base64_image = base64.b64encode(contents).decode('utf-8')
    mime_type = file.content_type or "image/jpeg"
    
    # Return data URL
    data_url = f"data:{mime_type};base64,{base64_image}"
    
    return {"url": data_url, "filename": file.filename}
