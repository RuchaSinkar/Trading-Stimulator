import React, { useState } from "react";
import axios from "axios";
import "./App.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function App() {

  const [ticker, setTicker] = useState("AAPL");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState("1y");

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
  `http://127.0.0.1:5000/strategy?ticker=${ticker}&range=${range}`
);

      setData(res.data);
      setLoading(false);

    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const latest = data.length > 0 ? data[data.length - 1] : null;

  return (
    <div className="container">

      <h1 className="title">Algorithmic Trading Strategy</h1>

      {/* Controls */}
      <div className="controls">

        <select
        value={ticker}
        onChange={(e) => setTicker(e.target.value)}
        className="input"
        >
        <option value="AAPL">AAPL</option>
        <option value="TSLA">TSLA</option>
        <option value="MSFT">MSFT</option>
        <option value="NVDA">NVDA</option>
        <option value="GOOGL">GOOGL</option>
        <option value="AMZN">AMZN</option>
        </select>


        <select
        value={range}
        onChange={(e) => setRange(e.target.value)}
        className="input"
        >
        <option value="1mo">1 Month</option>
        <option value="3mo">3 Months</option>
        <option value="6mo">6 Months</option>
        <option value="1y">1 Year</option>
        <option value="5y">5 Years</option>
        </select>


        <button className="button" onClick={fetchData}>
        Run Strategy
        </button>

        </div>

      {loading && <p>Loading market data...</p>}

      {/* Chart */}
      {data.length > 0 && (
        <div className="chartBox">

          <ResponsiveContainer width="100%" height={400}>

            <LineChart data={data}>

              <CartesianGrid strokeDasharray="4 4" />

              <XAxis
                dataKey="Date"
                tickFormatter={(date) =>
                  new Date(date).toLocaleDateString()
                }
              />

              <YAxis domain={["auto", "auto"]} />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "none",
                  color: "white"
                }}
                labelFormatter={(date) =>
                  new Date(date).toLocaleDateString()
                }
              />

              <Legend />

              <Line
                type="monotone"
                dataKey="Close"
                stroke="#000000"
                strokeWidth={2}
                dot={false}
              />

              <Line
                type="monotone"
                dataKey="MA_20"
                stroke="#ff7300"
                strokeWidth={2}
                dot={false}
              />

              <Line
                type="monotone"
                dataKey="MA_50"
                stroke="#16a34a"
                strokeWidth={2}
                dot={false}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>
      )}

      {/* Strategy Insights */}
      {latest && (
        <div className="cardContainer">

          <div className="card">
            <h3>Latest Price</h3>
            <p>{latest.Close?.toFixed(2)}</p>
          </div>

          <div className="card">
            <h3>MA 20</h3>
            <p>{latest.MA_20?.toFixed(2)}</p>
          </div>

          <div className="card">
            <h3>MA 50</h3>
            <p>{latest.MA_50?.toFixed(2)}</p>
          </div>

          <div className="card">
            <h3>Signal</h3>
            <p>{latest.Signal === 1 ? "BUY 📈" : "SELL 📉"}</p>
          </div>

        </div>
      )}

    </div>
  );
}

export default App;