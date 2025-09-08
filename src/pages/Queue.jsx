import React, { useEffect, useState } from "react";
import "../styles/Queue.css";

const Queue = () => {
  const [queue, setQueue] = useState([]);

  // ✅ Fetch live queue
  useEffect(() => {
    fetch("http://localhost:8032/api/queue")
      .then((res) => res.json())
      .then((data) => setQueue(data))
      .catch((err) => console.error("Error fetching queue:", err));
  }, []);

  // ✅ Update queue entry status
  const updateStatus = (id, status) => {
    fetch(`http://localhost:8032/api/queue/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    })
      .then((res) => res.json())
      .then((updatedEntry) => {
        setQueue(queue.map((q) => (q.id === updatedEntry.id ? updatedEntry : q)));
      })
      .catch((err) => console.error("Error updating queue:", err));
  };

  return (
    <div className="queue-page">
      <h1>🏥 Live Queue Management</h1>

      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {queue.map((entry, index) => (
            <tr key={index}>
              <td>{entry.patient?.name || "Unknown"}</td>
              <td>{entry.doctor?.name || "Unknown"}</td>
              <td>
                <span className={`status ${entry.status.toLowerCase()}`}>
                  {entry.status}
                </span>
              </td>
              <td>
                {entry.status !== "Completed" && (
                  <button onClick={() => updateStatus(entry.id, "Completed")}>
                    Mark Completed
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Queue;
