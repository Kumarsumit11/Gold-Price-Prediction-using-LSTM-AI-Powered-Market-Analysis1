import os
import numpy as np
import pandas as pd
import joblib
import tensorflow as tf
import yfinance as yf
from live_data import get_live_gold_data

SYMBOL = "GC=F"


def get_live_price(fallback):
    """Return Yahoo's real-time quote; fall back to the last candle close."""
    try:
        price = yf.Ticker(SYMBOL).fast_info["last_price"]
        if price:
            return float(price)
    except Exception:
        pass
    return float(fallback)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATA_PATH = os.path.join(BASE_DIR, "data", "gold_15min_synthetic_dataset.xlsx")
MODEL_PATH = os.path.join(BASE_DIR, "models", "gold_lstm_model.keras")
SCALER_X_PATH = os.path.join(BASE_DIR, "models", "lstm_scaler_x.pkl")
SCALER_Y_PATH = os.path.join(BASE_DIR, "models", "lstm_scaler_y.pkl")
FEATURES_PATH = os.path.join(BASE_DIR, "models", "lstm_features.pkl")
METRICS_PATH = os.path.join(BASE_DIR, "models", "lstm_metrics.pkl")

LOOKBACK = 20

# Load once
MODEL = tf.keras.models.load_model(MODEL_PATH)
SCALER_X = joblib.load(SCALER_X_PATH)
SCALER_Y = joblib.load(SCALER_Y_PATH)
FEATURES = joblib.load(FEATURES_PATH)
METRICS = joblib.load(METRICS_PATH)


def load_data():

    df = get_live_gold_data()

    print("\nDownloaded Live Data:")
    print(df.tail(2))

    missing = [
        feature
        for feature in FEATURES
        if feature not in df.columns
    ]

    print("\nMissing Features:")
    print(missing)

    return df

def predict_latest_lstm():

    df = load_data()

    df = df.dropna(subset=FEATURES)
    

    print("\nFeature Count Expected:", len(FEATURES))
    print("Feature Count Available:", len(df.columns))

    latest_rows = df.tail(LOOKBACK)

    # Last completed 15-min candle close (what the model predicts from)
    last_close = float(
        latest_rows.iloc[-1]["Close"]
    )

    # Real-time Yahoo quote for display (falls back to last_close)
    current_price = get_live_price(last_close)

    X_latest = latest_rows[FEATURES].values

    X_scaled = SCALER_X.transform(X_latest)

    X_input = np.array([X_scaled])

    pred_scaled = MODEL.predict(
        X_input,
        verbose=0
    )

    predicted_price = float(
        SCALER_Y.inverse_transform(pred_scaled)[0][0]
    )

    change = predicted_price - last_close

    change_percent = (
        change / last_close
    ) * 100

    if change_percent > 0.2:
        signal = "BUY"
        direction = "UP"
    elif change_percent < -0.2:
        signal = "SELL"
        direction = "DOWN"
    else:
        signal = "HOLD"
        direction = "SIDEWAYS"

    confidence = max(
        10,
        min(
            98,
            50
            + abs(change_percent) * 10
            + METRICS.get("r2", 0) * 30,
        ),
    )

    return {
        "current_price": round(current_price, 2),
        "last_close": round(last_close, 2),
        "predicted_price": round(predicted_price, 2),
        "change": round(change, 2),
        "change_percent": round(change_percent, 4),
        "direction": direction,
        "signal": signal,
        "confidence": round(confidence, 1),
        "model": "LSTM",
        "r2_score": round(float(METRICS.get("r2", 0)), 4),
        "mae": round(float(METRICS.get("mae", 0)), 4),
        "rmse": round(float(METRICS.get("rmse", 0)), 4),
    }


def get_chart_data(n=500):

    df = load_data()

    subset = df.tail(n)

    return {
        "dates": subset["Datetime"]
        .dt.strftime("%Y-%m-%d %H:%M")
        .tolist(),

        "open": subset["Open"]
        .round(2)
        .tolist(),

        "high": subset["High"]
        .round(2)
        .tolist(),

        "low": subset["Low"]
        .round(2)
        .tolist(),

        "prices": subset["Close"]
        .round(2)
        .tolist(),

        "volume": subset["Volume"]
        .tolist(),
    }


def get_indicators():

    df = load_data()

    row = df.iloc[-1]

    return {
        "RSI": round(float(row["RSI_14"]), 2),
        "MACD": round(float(row["MACD"]), 4),
        "Signal": round(float(row["MACD_Signal"]), 4),
        "Histogram": round(
            float(row["MACD_Histogram"]),
            4,
        ),
        "EMA20": round(float(row["EMA_20"]), 2),
        "EMA50": round(float(row["EMA_50"]), 2),
        "EMA200": round(float(row["EMA_200"]), 2),
    }


def get_market_factors():

    df = load_data()

    row = df.iloc[-1]
    prev = df.iloc[-2]

    vol_change = (
        (
            row["Volume"]
            - prev["Volume"]
        )
        / max(prev["Volume"], 1)
    ) * 100

    rsi = float(row["RSI_14"])

    return {
        "RSI": {
            "value": round(rsi, 2),
            "status": (
                "Overbought"
                if rsi > 70
                else (
                    "Oversold"
                    if rsi < 30
                    else "Neutral"
                )
            ),
        },
        "ATR": {
            "value": round(
                float(row["ATR_14"]),
                4,
            ),
            "label": "Average True Range",
        },
        "Momentum": {
            "value": round(
                float(row["Momentum_10"]),
                4,
            ),
            "label": "10-Bar Momentum",
        },
        "Volume": {
            "value": int(row["Volume"]),
            "change_pct": round(
                vol_change,
                2,
            ),
        },
    }


if __name__ == "__main__":
    import json

    print(
        json.dumps(
            predict_latest_lstm(),
            indent=2
        )
    )