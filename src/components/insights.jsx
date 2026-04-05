import React from "react";

function Insights({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const highest = expenses.reduce(
    (max, t) => (t.amount > (max?.amount || 0) ? t : max),
    {}
  );

  return (
    <div className="card">
      <h2>💡 Insights</h2>
      <p>Highest Spending: {highest?.category}</p>
    </div>
  );
}

export default Insights;