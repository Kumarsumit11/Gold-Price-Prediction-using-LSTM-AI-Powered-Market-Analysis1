
import yfinance as yf
import pandas as pd
import ta


def get_live_gold_data():

    print("Downloading live gold data...")

    df = yf.download(
        "GC=F",
        period="30d",
        interval="15m",
        auto_adjust=True,
        progress=False
    )
#fixed mulitple reports
    # Fix MultiIndex columns
    if isinstance(df.columns, pd.MultiIndex):
        df.columns = df.columns.get_level_values(0)

    df = df.reset_index()

    numeric_cols = ["Open", "High", "Low", "Close", "Volume"]

    for col in numeric_cols:
        df[col] = pd.to_numeric(df[col], errors="coerce")

    close = df["Close"]
    high = df["High"]
    low = df["Low"]
    volume = df["Volume"]

    # ==========================
    # RSI
    # ==========================
    df["RSI_14"] = ta.momentum.RSIIndicator(
        close=close,
        window=14
    ).rsi()

    # ==========================
    # EMA
    # ==========================
    df["EMA_20"] = ta.trend.EMAIndicator(
        close=close,
        window=20
    ).ema_indicator()

    df["EMA_50"] = ta.trend.EMAIndicator(
        close=close,
        window=50
    ).ema_indicator()

    df["EMA_200"] = ta.trend.EMAIndicator(
        close=close,
        window=200
    ).ema_indicator()

    # ==========================
    # MACD
    # ==========================
    macd = ta.trend.MACD(close)

    df["MACD"] = macd.macd()
    df["MACD_Signal"] = macd.macd_signal()
    df["MACD_Histogram"] = macd.macd_diff()

    # ==========================
    # ATR
    # ==========================
    df["ATR_14"] = ta.volatility.AverageTrueRange(
        high=high,
        low=low,
        close=close,
        window=14
    ).average_true_range()

    # ==========================
    # Bollinger Bands
    # ==========================
    bb = ta.volatility.BollingerBands(
        close=close,
        window=20,
        window_dev=2
    )

    df["Bollinger_Upper"] = bb.bollinger_hband()
    df["Bollinger_Middle"] = bb.bollinger_mavg()
    df["Bollinger_Lower"] = bb.bollinger_lband()

    # ==========================
    # Stochastic
    # ==========================
    stoch = ta.momentum.StochasticOscillator(
        high=high,
        low=low,
        close=close,
        window=14,
        smooth_window=3
    )

    df["Stochastic_K"] = stoch.stoch()
    df["Stochastic_D"] = stoch.stoch_signal()

    # ==========================
    # Williams %R
    # ==========================
    df["Williams_R"] = ta.momentum.WilliamsRIndicator(
        high=high,
        low=low,
        close=close,
        lbp=14
    ).williams_r()

    # ==========================
    # ROC
    # ==========================
    df["ROC_10"] = ta.momentum.ROCIndicator(
        close=close,
        window=10
    ).roc()

    # ==========================
    # Momentum
    # ==========================
    df["Momentum_10"] = close - close.shift(10)

    # ==========================
    # Volume Change
    # ==========================
    df["Volume_Change"] = volume.pct_change()

    # ==========================
    # Lag Features
    # ==========================
    df["Close_Lag_1"] = close.shift(1)
    df["Close_Lag_2"] = close.shift(2)
    df["Close_Lag_3"] = close.shift(3)
    df["Close_Lag_5"] = close.shift(5)
    df["Close_Lag_10"] = close.shift(10)

    # ==========================
    # Rolling Means
    # ==========================
    df["Rolling_Mean_5"] = close.rolling(5).mean()
    df["Rolling_Mean_10"] = close.rolling(10).mean()
    df["Rolling_Mean_20"] = close.rolling(20).mean()

    # ==========================
    # Rolling STD
    # ==========================
    df["Rolling_STD_5"] = close.rolling(5).std()
    df["Rolling_STD_10"] = close.rolling(10).std()
    df["Rolling_STD_20"] = close.rolling(20).std()

    # ==========================
    # Typical Price
    # ==========================
    df["Typical_Price"] = (
        high + low + close
    ) / 3

    # ==========================
    # VWAP
    # ==========================
    df["VWAP"] = (
        (df["Typical_Price"] * volume).cumsum()
        / volume.cumsum()
    )

    df["VWAP_Distance"] = (
        close - df["VWAP"]
    )

    df["VWAP_Distance_Pct"] = (
        (close - df["VWAP"])
        / df["VWAP"]
    )

    df = df.dropna().reset_index(drop=True)

    print("\nDataset Shape:")
    print(df.shape)

    print("\nLATEST MARKET DATA:")
    print(df[["Datetime", "Close"]].tail(5))

    print("\nLATEST CLOSE PRICE:")
    print(df.iloc[-1]["Close"])

    return df


if __name__ == "__main__":

    df = get_live_gold_data()

    print("\nColumns:")
    print(df.columns.tolist())

    print("\nLast Row:")
    print(df.tail(1).T)

