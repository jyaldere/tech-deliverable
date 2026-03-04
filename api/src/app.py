from contextlib import asynccontextmanager
from datetime import datetime
from typing import AsyncIterator

from fastapi import FastAPI, Form, status, Query
from fastapi.responses import RedirectResponse, JSONResponse
from typing_extensions import TypedDict
from datetime import datetime, timedelta

from services.database import JSONDatabase


class Quote(TypedDict):
    name: str
    message: str
    time: str


database: JSONDatabase[list[Quote]] = JSONDatabase("data/database.json")


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    """Handle database management when running app."""
    if "quotes" not in database:
        print("Adding quotes entry to database")
        database["quotes"] = []

    yield

    database.close()


app = FastAPI(lifespan=lifespan)


@app.post("/quote")
def post_message(name: str = Form(), message: str = Form()) -> RedirectResponse:
    """
    Process a user submitting a new quote.
    You should not modify this function except for the return value.
    """
    now = datetime.now()
    quote = Quote(name=name, message=message, time=now.isoformat(timespec="seconds"))
    database["quotes"].append(quote)

    # You may modify the return value as needed to support other functionality
    return RedirectResponse("/", status.HTTP_303_SEE_OTHER)


# TODO: add another API route with a query parameter to retrieve quotes based on max age
@app.get("/quotes", response_class=JSONResponse)
def get_quotes(max_age: str=Query("all", enum=["week", "month", "year", "all"])):

    """
    Retrieve quotes filtered by max age (Show quotes from {All Time, Past: Week/Month/Year}).
    """
    
    now = datetime.now()

    # Determine what range is based on current time/day
    if max_age == "week":
        cutoff = now - timedelta(weeks=1)
    elif max_age == "month":
        cutoff = now - timedelta(days=30)
    elif max_age == "year":
        cutoff = now - timedelta(days=365)
    else:
        # All Time
        cutoff = None
    
    # Get JSON list of quotes
    quotes = database["quotes"]

    # Apply cutoff if applicable
    if cutoff:
        filtered = [
            q for q in quotes
            if datetime.fromisoformat(q["time"]) >= cutoff
        ]
    else:
        # All Time
        filtered = quotes

    return filtered