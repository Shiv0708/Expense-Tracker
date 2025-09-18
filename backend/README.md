# Expense Tracker Backend (FastAPI + MongoDB)

This backend provides:
- User authentication (JWT)
- Expense CRUD (add, view, delete)
- Fixed categories: Food, Travel, Bills, Others
- MongoDB database

## Quick Start
1. Install dependencies: `pip install fastapi uvicorn pymongo python-jose passlib[bcrypt]`
2. Run server: `uvicorn main:app --reload`

## Endpoints
- `/auth/signup` - Register new user
- `/auth/login` - Login and get JWT
- `/expenses` - CRUD for expenses (JWT required)

## Environment
- Python 3.8+
- MongoDB (local or Atlas)

## Configuration
Set your MongoDB URI in `main.py`.
