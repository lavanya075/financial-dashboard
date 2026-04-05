import React, { useState } from "react";
import { transactionsData } from "../data/data";
import SummaryCards from "../components/SummaryCards";
import Transactions from "../components/Transactions";
import Insights from "../components/Insights";
import Chart from "../components/Chart";

function Dashboard({ role }) {
  const [transactions, setTransactions] = useState(transactionsData);

  const handleDelete = (id) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
  };

  return (
    <div>
      <SummaryCards transactions={transactions} />
      <Chart transactions={transactions} />
      <Transactions
        transactions={transactions}
        role={role}
        onDelete={handleDelete}
      />
      <Insights transactions={transactions} />
    </div>
  );
}

export default Dashboard;