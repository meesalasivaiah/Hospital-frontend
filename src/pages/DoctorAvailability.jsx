import { useEffect, useState } from "react";
import "../styles/DoctorAvailability.css";

const DoctorAvailability = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [slots, setSlots] = useState([]);

  // ✅ Fetch doctors
  useEffect(() => {
    fetch("https://hospital-backend-1q9b.onrender.com/api/doctors")
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error("Error fetching doctors:", err));
  }, []);

  // ✅ Fetch availability for selected doctor
  const viewAvailability = (doctorId) => {
    setSelectedDoctor(doctorId);
    fetch(`http://localhost:8032/api/doctors/${doctorId}/availability`)
      .then((res) => res.json())
      .then((data) => setSlots(data))
      .catch((err) => console.error("Error fetching slots:", err));
  };

  // ✅ Book an appointment
  const bookSlot = (slotId) => {
    fetch("http://localhost:8032/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        doctorId: selectedDoctor,
        slotId: slotId,
        patientId: 1 // 🔥 replace with logged-in patient ID
      })
    })
      .then((res) => res.json())
      .then(() => {
        alert("✅ Appointment booked successfully!");
        viewAvailability(selectedDoctor); // refresh slots
      })
      .catch((err) => console.error("Error booking appointment:", err));
  };

  return (
    <div className="availability-page">
      <h1>🩺 Doctor Availability</h1>

      <div className="doctor-list">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className={`doctor-card ${
              selectedDoctor === doc.id ? "selected" : ""
            }`}
            onClick={() => viewAvailability(doc.id)}
          >
            <h3>{doc.name}</h3>
            <p>Specialization: {doc.specialization}</p>
          </div>
        ))}
      </div>

      {selectedDoctor && (
        <div className="slots-section">
          <h2>Available Slots</h2>
          {slots.length > 0 ? (
            <div className="slots-grid">
              {slots.map((slot, idx) => (
                <div
                  key={idx}
                  className={`slot ${
                    slot.booked ? "booked" : "available"
                  }`}
                >
                  <p>{slot.time}</p>
                  {!slot.booked && (
                    <button onClick={() => bookSlot(slot.id)}>Book</button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p>No slots available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default DoctorAvailability;
