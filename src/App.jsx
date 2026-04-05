import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import "./index.css";

function App() {
  const [role, setRole] = useState("viewer");

  return (
    <div className="container">
  <h1>💰 Finance Dashboard</h1>

  <select onChange={(e) => setRole(e.target.value)}>
    <option value="viewer">Viewer</option>
    <option value="admin">Admin</option>
  </select>

  <Dashboard role={role} />
</div>
  );
}

export default App;