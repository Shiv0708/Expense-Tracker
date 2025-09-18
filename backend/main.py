import joblib
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel
from typing import List, Optional
from pymongo import MongoClient
from bson import ObjectId
import os

# --- Config ---
SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60
MONGO_URI = os.getenv("MONGO_URI", "mongodb+srv://23bce320_db_user:4S5SL5kpesEq4D45@cluster0.ushmn5t.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")

client = MongoClient(MONGO_URI)
db = client["expense_tracker"]
users_col = db["users"]
expenses_col = db["expenses"]

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")



# --- FastAPI ---
app = FastAPI()

# --- ML Model ---
try:
    clf = joblib.load("category_model.pkl")
    vectorizer = joblib.load("category_vectorizer.pkl")
except Exception:
    clf = None
    vectorizer = None

class PredictRequest(BaseModel):
    text: str

@app.post("/predict-category")
def predict_category(req: PredictRequest):
    if clf is None or vectorizer is None:
        raise HTTPException(status_code=500, detail="ML model not loaded")
    if not req.text or len(req.text.strip()) == 0:
        raise HTTPException(status_code=400, detail="Text is required")
    X = vectorizer.transform([req.text])
    pred = clf.predict(X)[0]
    return {"category": pred}
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel
from typing import List, Optional
from pymongo import MongoClient
from bson import ObjectId
import os

# --- Config ---
SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60
MONGO_URI = os.getenv("MONGO_URI", "mongodb+srv://23bce320_db_user:4S5SL5kpesEq4D45@cluster0.ushmn5t.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")

client = MongoClient(MONGO_URI)
db = client["expense_tracker"]
users_col = db["users"]
expenses_col = db["expenses"]

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

# --- Models ---
class User(BaseModel):
    email: str
    password: str

class Expense(BaseModel):
    title: str
    amount: float
    category: str
    date: str
    description: Optional[str] = ""

class ExpenseOut(Expense):
    id: str

class Token(BaseModel):
    access_token: str
    token_type: str

# --- Utils ---
def verify_password(plain, hashed):
    return pwd_context.verify(plain, hashed)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

def decode_access_token(token: str):
    return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])

# --- Auth ---
async def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = decode_access_token(token)
        email = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        user = users_col.find_one({"email": email})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

# --- FastAPI ---
app = FastAPI()

CATEGORIES = ["Transportation", "Food & Dining", "Bills & Utilities", "Others","Shopping","Entertainment","Healthcare","Education","Travel"]

@app.post("/auth/signup")
def signup(user: User):
    # Email validation
    if not user.email or "@" not in user.email:
        raise HTTPException(status_code=400, detail="Invalid email address")
    # Password validation
    if not user.password or len(user.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters")
    if users_col.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed = get_password_hash(user.password)
    users_col.insert_one({"email": user.email, "password": hashed})
    return {"msg": "User created"}

@app.post("/auth/login", response_model=Token)
def login(form: OAuth2PasswordRequestForm = Depends()):
    user = users_col.find_one({"email": form.username})
    if not user or not verify_password(form.password, user["password"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    token = create_access_token({"sub": user["email"]})
    return {"access_token": token, "token_type": "bearer"}

@app.get("/categories", response_model=List[str])
def get_categories():
    return CATEGORIES

@app.post("/expenses", response_model=ExpenseOut)
def add_expense(expense: Expense, user=Depends(get_current_user)):
    # Title validation
    if not expense.title or len(expense.title.strip()) == 0:
        raise HTTPException(status_code=400, detail="Title is required")
    # Amount validation
    if expense.amount is None or expense.amount <= 0:
        raise HTTPException(status_code=400, detail="Amount must be positive")
    # Category validation
    if expense.category not in CATEGORIES:
        raise HTTPException(status_code=400, detail="Invalid category")
    # Date validation
    if not expense.date or len(expense.date) < 8:
        raise HTTPException(status_code=400, detail="Date is required")
    doc = expense.dict()
    doc["user"] = user["email"]
    result = expenses_col.insert_one(doc)
    return ExpenseOut(**expense.dict(), id=str(result.inserted_id))

@app.get("/expenses", response_model=List[ExpenseOut])
def list_expenses(user=Depends(get_current_user)):
    docs = expenses_col.find({"user": user["email"]})
    return [ExpenseOut(**{**doc, "id": str(doc["_id"])}) for doc in docs]

@app.delete("/expenses/{expense_id}")
def delete_expense(expense_id: str, user=Depends(get_current_user)):
    result = expenses_col.delete_one({"_id": ObjectId(expense_id), "user": user["email"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Expense not found")
    return {"msg": "Deleted"}
