from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import traceback

from predict_lstm import (
    predict_latest_lstm,
    get_chart_data,
    get_indicators,
    get_market_factors
)
# gold predeiction model dfiuh ifdhuujkhgu fyttf 7u7u
app = FastAPI(
    title="Gold Price Prediction API",
    description="Gold 15-minute forecasting backend with LSTM",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "status": "ok",
        "message": "Gold Prediction API is running"
    }


@app.get("/api/prediction")
def prediction():
    try:
        return JSONResponse(content=predict_latest_lstm())
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/prediction-lstm")
def prediction_lstm():
    try:
        return JSONResponse(content=predict_latest_lstm())
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/chart-data")
def chart_data(n: int = 500):
    try:
        return JSONResponse(content=get_chart_data(n))
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/indicators")
def indicators():
    try:
        return JSONResponse(content=get_indicators())
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/market-factors")
def market_factors():
    try:
        return JSONResponse(content=get_market_factors())
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("op:app", host="0.0.0.0", port=8000, reload=True)
