from pydantic import BaseModel

class QueryRequest(BaseModel):
    query: str
    openai_api_key: str