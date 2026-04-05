import React from "react";

function SummaryCards({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
   <div className="card">
  <h2>📊 Summary</h2>
  <p><strong>Balance:</strong> ₹{balance}</p>
  <p><strong>Income:</strong> ₹{income}</p>
  <p><strong>Expense:</strong> ₹{expense}</p>
</div>
  );
}

export default SummaryCards;