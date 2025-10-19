from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Waitlist Models
class WaitlistCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr

class WaitlistResponse(BaseModel):
    id: str
    name: str
    email: str
    created_at: datetime
    status: str

class WaitlistEntry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "active"

# Contact Form Models
class ContactCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=1, max_length=200)
    message: str = Field(..., min_length=1, max_length=2000)

class ContactResponse(BaseModel):
    id: str
    created_at: datetime

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "unread"

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Waitlist Endpoints
@api_router.post("/waitlist")
async def create_waitlist_entry(input: WaitlistCreate):
    try:
        # Check if email already exists
        existing = await db.waitlist.find_one({"email": input.email.lower()})
        if existing:
            raise HTTPException(
                status_code=400,
                detail="This email is already on our waitlist!"
            )
        
        # Create new waitlist entry
        entry = WaitlistEntry(
            name=input.name,
            email=input.email.lower()
        )
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = entry.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.waitlist.insert_one(doc)
        
        return {
            "success": True,
            "message": "Successfully joined the waitlist!",
            "data": {
                "id": entry.id,
                "name": entry.name,
                "email": entry.email
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Error creating waitlist entry: {e}")
        raise HTTPException(status_code=500, detail="Failed to join waitlist. Please try again.")

@api_router.get("/waitlist")
async def get_waitlist_entries():
    try:
        entries = await db.waitlist.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for entry in entries:
            if isinstance(entry['created_at'], str):
                entry['created_at'] = datetime.fromisoformat(entry['created_at'])
        
        return {
            "success": True,
            "count": len(entries),
            "data": entries
        }
    except Exception as e:
        logging.error(f"Error fetching waitlist: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch waitlist entries")


# Contact Form Endpoints
@api_router.post("/contact")
async def create_contact_message(input: ContactCreate):
    try:
        # Create new contact message
        message = ContactMessage(
            name=input.name,
            email=input.email.lower(),
            subject=input.subject,
            message=input.message
        )
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = message.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.contact_messages.insert_one(doc)
        
        return {
            "success": True,
            "message": "Message sent successfully!",
            "data": {
                "id": message.id
            }
        }
    except Exception as e:
        logging.error(f"Error creating contact message: {e}")
        raise HTTPException(status_code=500, detail="Failed to send message. Please try again.")

@api_router.get("/contact")
async def get_contact_messages():
    try:
        messages = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for message in messages:
            if isinstance(message['created_at'], str):
                message['created_at'] = datetime.fromisoformat(message['created_at'])
        
        return {
            "success": True,
            "count": len(messages),
            "data": messages
        }
    except Exception as e:
        logging.error(f"Error fetching contact messages: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch contact messages")


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()