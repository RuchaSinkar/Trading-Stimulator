from flask import Flask, jsonify, request
from flask_cors import CORS
import yfinance as yf
import pandas as pd

app = Flask(__name__)
CORS(app)

"""@app.route("/strategy")
def strategy():

    ticker = request.args.get("ticker", "AAPL")

    data = yf.download(ticker, start="2023-01-01")

    # Fix possible multi-index columns
    if isinstance(data.columns, pd.MultiIndex):
        data.columns = data.columns.get_level_values(0)

    data["MA_20"] = data["Close"].rolling(20).mean()
    data["MA_50"] = data["Close"].rolling(50).mean()

    data["Signal"] = 0
    data.loc[data["MA_20"] > data["MA_50"], "Signal"] = 1
    data.loc[data["MA_20"] < data["MA_50"], "Signal"] = -1

    data = data.dropna().reset_index()

    # Convert Date to string so JSON can handle it
    data["Date"] = data["Date"].astype(str)

    result = data[["Date","Close","MA_20","MA_50","Signal"]].to_dict(orient="records")

    return jsonify(result)
"""
@app.route("/strategy")
def strategy():

    ticker = request.args.get("ticker", "AAPL")
    range = request.args.get("range", "1y")

    data = yf.download(ticker, period=range)

    if isinstance(data.columns, pd.MultiIndex):
        data.columns = data.columns.get_level_values(0)

    data["MA_20"] = data["Close"].rolling(20).mean()
    data["MA_50"] = data["Close"].rolling(50).mean()

    data["Signal"] = 0
    data.loc[data["MA_20"] > data["MA_50"], "Signal"] = 1
    data.loc[data["MA_20"] < data["MA_50"], "Signal"] = -1

    # Detect crossover (buy/sell)
    data["Position"] = data["Signal"].diff()

    data = data.dropna().reset_index()

    data["Date"] = data["Date"].astype(str)

    result = data[
        ["Date", "Close", "MA_20", "MA_50", "Signal", "Position"]
    ].to_dict(orient="records")

    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)