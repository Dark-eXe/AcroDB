from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from fastapi.responses import JSONResponse
from backend.api.routes import router
from backend.core.config import CORS_CONFIG
from backend.core.rate_limit import limiter

app = FastAPI()

# Setup slowapi
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, lambda request, exc: JSONResponse(
    status_code=429,
    content={"error": "Rate limit exceeded. Try again soon."}
))
app.add_middleware(SlowAPIMiddleware)

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    **CORS_CONFIG
)

# Include routes
app.include_router(router)

@app.get("/debug/aws-identity")
def aws_identity():
    import boto3
    sts = boto3.client("sts", region_name="us-east-1")
    return sts.get_caller_identity()

@app.get("/debug/dynamodb")
def test_dynamodb():
    import boto3

    dynamodb = boto3.client("dynamodb", region_name="us-east-1")
    response = dynamodb.describe_table(
        TableName = "Parkourpedia"
    )

    return {
        "table": response["Table"]["TableName"],
        "status": response["Table"]["TableStatus"]
    }