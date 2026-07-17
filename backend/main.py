# from fastapi import FastAPI, Body
# from sqlalchemy import create_engine, text
# import requests

# app = FastAPI()

# # Database configuration
# DATABASE_URL = "postgresql://postgres:password@localhost:5432/leetcode_db"
# engine = create_engine(DATABASE_URL)

# @app.get("/questions")
# def get_questions():
#     with engine.connect() as conn:
#         # Use text() for raw SQL queries in SQLAlchemy 2.0+
#         result = conn.execute(text("SELECT * FROM questions"))
#         # Convert rows to a list of dictionaries
#         questions = [dict(row._mapping) for row in result]
#     return {"questions": questions}

# CLIENT_ID = "6f20b25b5f0f64a04651b869ff01554"
# CLIENT_SECRET = "9d755e03fcd0502c760860fa2d7b1d9312789316f875944d2cf2200bd59ee4bd"

# # Use Body() to tell FastAPI to look in the JSON payload
# @app.post("/execute")
# async def execute_code(
#     language: str = Body(...), 
#     code: str = Body(...)
# ):
#     lang_map = {"python": "python3", "cpp": "cpp17", "java": "java"}
    
#     payload = {
#         "clientId": CLIENT_ID,
#         "clientSecret": CLIENT_SECRET,
#         "script": code,
#         "language": lang_map.get(language, "python3"),
#         "versionIndex": "0"
#     }
    
#     response = requests.post("https://api.jdoodle.com/v1/execute", json=payload)
#     return response.json()



# from fastapi import FastAPI, Body
# from fastapi.middleware.cors import CORSMiddleware
# from sqlalchemy import create_engine, text
# import requests

# app = FastAPI()

# # Add CORS Middleware to allow requests from your frontend
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:3000"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Database configuration
# DATABASE_URL = "postgresql://postgres:password@localhost:5432/leetcode_db"
# engine = create_engine(DATABASE_URL)

# @app.get("/questions")
# def get_questions():
#     with engine.connect() as conn:
#         # Use text() for raw SQL queries in SQLAlchemy 2.0+
#         result = conn.execute(text("SELECT * FROM questions"))
#         # Convert rows to a list of dictionaries
#         questions = [dict(row._mapping) for row in result]
#     return {"questions": questions}

# CLIENT_ID = "6f20b25b5f0f64a04651b869ff01554"
# CLIENT_SECRET = "9d755e03fcd0502c760860fa2d7b1d9312789316f875944d2cf2200bd59ee4bd"

# # Use Body() to tell FastAPI to look in the JSON payload
# @app.post("/execute")
# async def execute_code(
#     language: str = Body(...), 
#     code: str = Body(...)
# ):
#     lang_map = {"python": "python3", "cpp": "cpp17", "java": "java"}
    
#     payload = {
#         "clientId": CLIENT_ID,
#         "clientSecret": CLIENT_SECRET,
#         "script": code,
#         "language": lang_map.get(language, "python3"),
#         "versionIndex": "0"
#     }
    
#     response = requests.post("https://api.jdoodle.com/v1/execute", json=payload)
#     return response.json()


from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, text
import requests

app = FastAPI()

# Add CORS Middleware to allow requests from your frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database configuration
DATABASE_URL = "postgresql://postgres:password@localhost:5432/leetcode_db"
engine = create_engine(DATABASE_URL)

@app.get("/questions")
def get_questions():
    with engine.connect() as conn:
        # Changed query from 'SELECT id, title, difficulty, description, topics'
        # to 'SELECT *' to avoid the 'UndefinedColumn' error.
        result = conn.execute(text("SELECT * FROM questions"))
        # Convert rows to a list of dictionaries
        questions = [dict(row._mapping) for row in result]
    return {"questions": questions}

CLIENT_ID = "6f20b25b5f0f64a04651b869ff01554"
CLIENT_SECRET = "9d755e03fcd0502c760860fa2d7b1d9312789316f875944d2cf2200bd59ee4bd"

# Use Body() to tell FastAPI to look in the JSON payload
@app.post("/execute")
async def execute_code(
    language: str = Body(...), 
    code: str = Body(...)
):
    lang_map = {"python": "python3", "cpp": "cpp17", "java": "java"}
    
    payload = {
        "clientId": CLIENT_ID,
        "clientSecret": CLIENT_SECRET,
        "script": code,
        "language": lang_map.get(language, "python3"),
        "versionIndex": "0"
    }
    
    response = requests.post("https://api.jdoodle.com/v1/execute", json=payload)
    return response.json()