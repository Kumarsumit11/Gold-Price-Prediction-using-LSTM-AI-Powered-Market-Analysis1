#  Gold Price Prediction using LSTM | AI Powered Market Analysis

An AI-powered Gold Price Prediction System that uses **LSTM (Long Short-Term Memory)** neural networks to forecast short-term gold prices using historical market data and technical indicators.

The project consists of a **FastAPI backend**, a **React frontend**, and a **deep learning model** trained on Gold Futures (GC=F) data from Yahoo Finance.

---

## Features

-  Gold Price Prediction using LSTM
-  Live Gold Futures (GC=F) market data
-  Interactive Gold Price Chart
-  Technical Indicators
  - RSI (14)
  - EMA 20
  - EMA 50
  - EMA 200
  - MACD
  - ATR
  - Bollinger Bands
  - VWAP
-  FastAPI REST API
-  React + Vite Dashboard
-  Buy / Sell / Hold Signal Generation
-  Confidence Score
-  Yahoo Finance Integration

---

#  Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts

### Backend
- Python
- FastAPI
- TensorFlow / Keras
- Scikit-Learn
- Pandas
- NumPy
- Joblib
- yfinance

---

#  Machine Learning

Model Used:

- LSTM (Long Short-Term Memory)

Training Data:

- Yahoo Finance Gold Futures (GC=F)

Target:

- Next 15-Minute Gold Price

Evaluation Metrics:

- RMSE
- MAE
- R² Score

---

#  Project Structure

```
Gold-Price-Prediction-using-LSTM-AI-Powered-Market-Analysis

│
├── backend
│   ├── app.py
│   ├── train_lstm.py
│   ├── predict_lstm.py
│   ├── live_data.py
│   ├── models
│   ├── data
│   └── requirements.txt
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.ts
│
├── screenshots
│
└── README.md
```

---

#  Installation

## Clone Repository

```bash
git clone https://github.com/Kumarsumit11/Gold-Price-Prediction-using-LSTM-AI-Powered-Market-Analysis.git
```

---

## Backend Setup

```bash
cd backend

pip install -r requirements.txt
```

Run API

```bash
python app.py
```

Backend runs at

```
http://localhost:8000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# API Endpoints

| Endpoint | Description |
|-----------|-------------|
| `/` | API Status |
| `/api/prediction` | Gold Price Prediction |
| `/api/prediction-lstm` | LSTM Prediction |
| `/api/chart-data` | Historical Chart Data |
| `/api/indicators` | Technical Indicators |
| `/api/market-factors` | Market Analysis |

---

# Technical Indicators Used

- RSI (14)
- EMA 20
- EMA 50
- EMA 200
- MACD
- MACD Signal
- MACD Histogram
- ATR
- Bollinger Bands
- VWAP
- Rolling Mean
- Rolling Standard Deviation

---

# Dashboard

### Prediction Dashboard

><img width="1898" height="882" alt="image" src="https://github.com/user-attachments/assets/0c01956e-373d-4a45-aa89-8ff4a27ed9da" />

---
### Price Chart

> <img width="1778" height="623" alt="image" src="https://github.com/user-attachments/assets/37fb8d4b-3421-4b8a-907f-476453f8ebb8" />


---

### Technical Indicators

> <img width="1792" height="619" alt="image" src="https://github.com/user-attachments/assets/28ce614f-c705-44e4-8d72-5db0e9349c77" />


---
# Future Improvements

- Real-time WebSocket Price Streaming
- Transformer-based Time Series Models
- PyCaret Model Benchmarking
- Sentiment Analysis Integration
- Multi-Timeframe Prediction
- XAU/USD Support
- Model Explainability using SHAP

---

#  Contributors

- **Pari**
- **Sumit Kumar**
- **Vanshika Kaur**
- **Swati Bhatt**
- 
---
# ⭐ If you found this project useful

Please consider giving it a ⭐ on GitHub.
