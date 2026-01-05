import React, { useEffect, useState } from "react";
import API from "../api/api";

const Dashboard = () => {
  const [stats, setStats] = useState({ totalItems: 0, completedItems: 0, pendingItems: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const res = await API.get("/dashboard");
      setStats(res.data);
    };
    fetchStats();
  }, []);

  return (
    <div className="border p-4 rounded shadow mb-4">
      <h2 className="text-xl font-bold mb-2">Dashboard</h2>
      <p>Total Items: {stats.totalItems}</p>
      <p>Completed Items: {stats.completedItems}</p>
      <p>Pending Items: {stats.pendingItems}</p>
    </div>
  );
};

export default Dashboard;
