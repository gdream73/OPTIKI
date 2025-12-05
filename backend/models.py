from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone
import uuid

class Project(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    code: Optional[str] = None
    category: str
    images: List[str] = []  # URLs or base64 strings
    date_created: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    order: int = 0
    featured: bool = False  # Show in carousel on homepage
    
class ProjectCreate(BaseModel):
    title: str
    description: str
    code: Optional[str] = None
    category: str
    images: List[str] = []
    order: int = 0
    featured: bool = False

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    code: Optional[str] = None
    category: Optional[str] = None
    images: Optional[List[str]] = None
    order: Optional[int] = None
    featured: Optional[bool] = None

class AdminLogin(BaseModel):
    username: str
    password: str

class AdminToken(BaseModel):
    access_token: str
    token_type: str = "bearer"
