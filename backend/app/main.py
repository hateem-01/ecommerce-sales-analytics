from fastapi import FastAPI

app = FastAPI()

@app.get("/api/summary")
async def get_summary():
    return {"summary": "This is a summary"}

@app.get("/api/products")
async def get_products():
    return [{"id": 1, "name": "Product A", "sales": 100}, {"id": 2, "name": "Product B", "sales": 200}]

@app.post("/api/login")
async def login(username: str, password: str):
    return {"token": "sample_token"}

@app.get("/api/user-settings")
async def get_user_settings():
    return {"theme": "dark"}
