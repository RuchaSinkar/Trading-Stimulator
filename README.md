# Algorithmic Trading Dashboard

Interactive web application for analyzing stock trading strategies using historical market data.

---

## Features

- **Moving Average Strategy:** MA20 & MA50 crossover-based buy/sell signals  
- **Interactive Charts:** Dynamic visualizations with Recharts  
- **RESTful Backend:** Flask API with `yfinance` for stock data and signal computation  
- **Responsive Frontend:** React.js frontend with seamless integration  

---

## Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/RuchaSinkar/Trading-Stimulator.git
cd Trading-Stimulator
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv         # Create virtual environment
# Activate venv:
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate
pip install -r requirements.txt
python app.py               # Start Flask server
```
Backend runs at http://localhost:5000

### 3. Setup Frontend (React)
```bash
cd ../frontend
npm install
npm start                   # Start React app
```
Frontend runs at http://localhost:3000.

---

## Usage

1. Open the frontend in your browser at http://localhost:3000.

2. Enter a stock symbol (e.g., AAPL) to fetch historical data.

3. View interactive charts showing MA20 & MA50 trends.

4. Buy/sell signals are highlighted based on MA crossovers.

---

## Tech Stack

Frontend: React.js, Recharts

Backend: Flask, Python, yfinance

---

## Future Improvements

- Multi-stock portfolio analysis

- Add more technical indicators (RSI, MACD, Bollinger Bands)

- User authentication and watchlists

- Real-time data streaming for live trading signals

---

## License

MIT © 2026
