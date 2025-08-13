import { useState } from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";

export default function Home() {
  const [entries, setEntries] = useState([]);
  const [symbol, setSymbol] = useState("");
  const [profit, setProfit] = useState("");

  const addEntry = () => {
    if (!symbol || !profit) return;
    const newEntry = { symbol, profit: parseFloat(profit) };
    setEntries([...entries, newEntry]);
    setSymbol("");
    setProfit("");
  };

  const data = {
    labels: entries.map((e, i) => i + 1),
    datasets: [
      {
        label: "P&L",
        data: entries.map(e => e.profit),
        borderColor: "rgb(75, 192, 192)",
        tension: 0.1
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-4">Trading Journal</h1>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Symbol"
          value={symbol}
          onChange={e => setSymbol(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Profit/Loss"
          value={profit}
          onChange={e => setProfit(e.target.value)}
          className="p-2 border rounded"
        />
        <button onClick={addEntry} className="bg-blue-500 text-white px-4 py-2 rounded">
          Add
        </button>
      </div>
      <Line data={data} />
      <ul className="mt-4">
        {entries.map((e, i) => (
          <li key={i}>
            {e.symbol}: {e.profit}
          </li>
        ))}
      </ul>
    </div>
  );
}
