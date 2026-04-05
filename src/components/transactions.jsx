import React, { useState } from "react";

function Transactions({ transactions, role, onDelete }) {
  const [search, setSearch] = useState("");

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card">
     <h2>📋 Transactions</h2>

      <input
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((t) => (
        <div key={t.id} className="flex">
          <span>{t.category}</span>
          <span>₹{t.amount}</span>

          {role === "admin" && (
            <button onClick={() => onDelete(t.id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Transactions;