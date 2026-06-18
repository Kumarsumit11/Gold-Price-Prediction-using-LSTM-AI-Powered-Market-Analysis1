
import os
import random
import numpy as np
import pandas as pd
import joblib

from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import (
    mean_squared_error,
    mean_absolute_error,
    r2_score,
)

import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import (
    LSTM,
    Dense,
    Dropout,
)
from tensorflow.keras.callbacks import EarlyStopping

from live_data import get_live_gold_data

print("LSTM FILE STARTED")

# =====================================================
# REPRODUCIBILITY
# =====================================================

random.seed(42)
np.random.seed(42)
tf.random.set_seed(42)

# =====================================================
# PATHS
# =====================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_DIR = os.path.join(BASE_DIR, "models")

MODEL_PATH = os.path.join(
    MODEL_DIR,
    "gold_lstm_model.keras"
)

SCALER_X_PATH = os.path.join(
    MODEL_DIR,
    "lstm_scaler_x.pkl"
)

SCALER_Y_PATH = os.path.join(
    MODEL_DIR,
    "lstm_scaler_y.pkl"
)

FEATURES_PATH = os.path.join(
    MODEL_DIR,
    "lstm_features.pkl"
)

METRICS_PATH = os.path.join(
    MODEL_DIR,
    "lstm_metrics.pkl"
)

os.makedirs(MODEL_DIR, exist_ok=True)

# =====================================================
# LOAD LIVE DATA
# =====================================================

print("Downloading Yahoo Finance Gold Data...")

df = get_live_gold_data()

df = df.sort_values(
    "Datetime"
).reset_index(drop=True)

# =====================================================
# CREATE TARGET
# Predict next 15-minute candle close
# =====================================================

df["Target_15min_Close"] = (
    df["Close"].shift(-1)
)

df["Target_15min_Direction"] = (
    df["Target_15min_Close"]
    > df["Close"]
).astype(int)

df = df.dropna().reset_index(drop=True)

print("Dataset Shape:", df.shape)

# =====================================================
# FEATURES
# =====================================================

DROP_COLS = [
    "Datetime",
    "Target_15min_Close",
    "Target_15min_Direction",
]

feature_cols = [
    c
    for c in df.columns
    if c not in DROP_COLS
]

print(
    "Total Features:",
    len(feature_cols)
)

# =====================================================
# X / Y
# =====================================================

X = df[feature_cols].values

y = df[
    "Target_15min_Close"
].values.reshape(-1, 1)

# =====================================================
# SCALING
# =====================================================

scaler_x = MinMaxScaler()

scaler_y = MinMaxScaler()

X_scaled = scaler_x.fit_transform(X)

y_scaled = scaler_y.fit_transform(y)

# =====================================================
# SEQUENCES
# =====================================================

LOOKBACK = 30

def create_sequences(
    X,
    y,
    lookback
):
    X_seq = []
    y_seq = []

    for i in range(
        lookback,
        len(X)
    ):
        X_seq.append(
            X[
                i - lookback:i
            ]
        )

        y_seq.append(y[i])

    return (
        np.array(X_seq),
        np.array(y_seq),
    )

X_seq, y_seq = create_sequences(
    X_scaled,
    y_scaled,
    LOOKBACK,
)

# =====================================================
# TRAIN TEST SPLIT
# =====================================================

split = int(
    len(X_seq) * 0.8
)

X_train = X_seq[:split]
X_test = X_seq[split:]

y_train = y_seq[:split]
y_test = y_seq[split:]

print(
    "X_train shape:",
    X_train.shape
)

print(
    "X_test shape:",
    X_test.shape
)

# =====================================================
# MODEL
# =====================================================

model = Sequential()

model.add(
    LSTM(
        128,
        return_sequences=True,
        input_shape=(
            LOOKBACK,
            len(feature_cols),
        ),
    )
)

model.add(
    Dropout(0.2)
)

model.add(
    LSTM(64)
)

model.add(
    Dropout(0.2)
)

model.add(
    Dense(
        32,
        activation="relu"
    )
)

model.add(
    Dense(1)
)

model.compile(
    optimizer="adam",
    loss="mse"
)

# =====================================================
# CALLBACKS
# =====================================================

early_stop = EarlyStopping(
    monitor="val_loss",
    patience=10,
    restore_best_weights=True,
)

# =====================================================
# TRAIN
# =====================================================

print(
    "\nTraining LSTM model..."
)

history = model.fit(
    X_train,
    y_train,
    validation_data=(
        X_test,
        y_test,
    ),
    epochs=100,
    batch_size=32,
    callbacks=[
        early_stop
    ],
    verbose=1,
)

# =====================================================
# EVALUATION
# =====================================================

y_pred_scaled = model.predict(
    X_test,
    verbose=0
)

y_pred = scaler_y.inverse_transform(
    y_pred_scaled
)

y_true = scaler_y.inverse_transform(
    y_test
)

rmse = np.sqrt(
    mean_squared_error(
        y_true,
        y_pred,
    )
)

mae = mean_absolute_error(
    y_true,
    y_pred,
)

r2 = r2_score(
    y_true,
    y_pred,
)

print("\nLSTM TEST METRICS")

print("RMSE:", rmse)

print("MAE :", mae)

print("R2  :", r2)

# =====================================================
# SAVE
# =====================================================

model.save(
    MODEL_PATH
)

joblib.dump(
    scaler_x,
    SCALER_X_PATH
)

joblib.dump(
    scaler_y,
    SCALER_Y_PATH
)

joblib.dump(
    feature_cols,
    FEATURES_PATH
)

joblib.dump(
    {
        "rmse": float(rmse),
        "mae": float(mae),
        "r2": float(r2),
        "lookback": LOOKBACK,
        "target": "Target_15min_Close",
    },
    METRICS_PATH,
)

print(
    "\nModel saved successfully."
)

print(
    "Training complete."
)
