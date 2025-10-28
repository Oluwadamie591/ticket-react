import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome to Your Dashboard</h1>
        <p>Manage your tickets efficiently and stay organized.</p>
      </header>

      <section className="dashboard-actions">
        <button className="btn-create">Create New Ticket</button>
        <button className="btn-logout">Log Out</button>
      </section>

      <section className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Tickets</h3>
          <p>24</p>
        </div>
        <div className="stat-card">
          <h3>Open Tickets</h3>
          <p>8</p>
        </div>
        <div className="stat-card">
          <h3>Closed Tickets</h3>
          <p>16</p>
        </div>
      </section>

      <footer className="footer">© 2025 Ticket Management App</footer>
    </div>
  );
};

export default Dashboard;
