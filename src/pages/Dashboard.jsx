import React from "react";
import "../styles/dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1>Hospital Management Dashboard</h1>
      <p>Welcome to the admin panel. Here’s the system overview:</p>

      <div className="dashboard-cards">
        <div className="card patients">
          <h2>👨‍⚕️ Patients</h2>
          <p>Manage and view registered patients.</p>
          <button>View Patients</button>
        </div>

        <div className="card doctors">
          <h2>🩺 Doctors</h2>
          <p>Manage doctors and their schedules.</p>
          <button>View Doctors</button>
        </div>

        <div className="card appointments">
          <h2>📅 Appointments</h2>
          <p>View, approve, or schedule appointments.</p>
          <button>View Appointments</button>
        </div>

        <div className="card queue">
          <h2>📋 Queue</h2>
          <p>Track waiting patients in real time.</p>
          <button>View Queue</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
