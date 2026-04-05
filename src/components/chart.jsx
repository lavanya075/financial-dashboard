import React from "react";
import { PieChart, Pie, Tooltip } from "recharts";

function Chart({ transactions }) {
  const data = [
    {
      name: "Income",
      value: transactions
        .filter((t) => t.type === "income")
        .reduce((a, b) => a + b.amount, 0),
    },
    {
      name: "Expense",
      value: transactions
        .filter((t) => t.type === "expense")
        .reduce((a, b) => a + b.amount, 0),
    },
  ];

  return (
    <div className="card">
     <h2>📈 Chart</h2>
      <PieChart width={400} height={200}>
        <Pie data={data} dataKey="value" outerRadius={80} />
        <Tooltip />
      </PieChart>
    </div>
  );
}

export default Chart;