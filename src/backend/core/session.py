import boto3
from AcroDB.AcroDB import AcroDB

def get_dynamodb_resources() -> dict:
    """Return cached or fresh DynamoDB resources per user request."""
    dynamodb = boto3.resource("dynamodb", region_name="us-east-1")

    resources = {
        "MAG_Code-of-Points": AcroDB(table=dynamodb.Table("MAG_Code-of-Points")),
        "WAG_Code-of-Points": AcroDB(table=dynamodb.Table("WAG_Code-of-Points")),
        "Parkourpedia": AcroDB(table=dynamodb.Table("Parkourpedia")),
    }
    return resources
