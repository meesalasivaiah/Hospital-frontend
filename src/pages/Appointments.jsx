import { useEffect, useState } from "react";
import "../styles/appointments.css";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    appointmentDate: "",
    reason: ""
  });

  // Fetch appointments, doctors, patients
  useEffect(() => {
    fetch("http://localhost:8032/api/appointments")
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((err) => console.error("Error fetching appointments:", err));

    fetch("http://localhost:8032/api/doctors")
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error("Error fetching doctors:", err));

    fetch("http://localhost:8032/api/patients")
      .then((res) => res.json())
      .then((data) => setPatients(data))
      .catch((err) => console.error("Error fetching patients:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.patientId || !formData.doctorId) {
      alert("Select both patient and doctor!");
      return;
    }

    const requestData = {
      ...formData,
      patientId: Number(formData.patientId),
      doctorId: Number(formData.doctorId)
    };

    fetch("https://hospital-backend-1q9b.onrender.com/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestData)
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to book appointment");
        return res.json();
      })
      .then((newAppointment) => {
        setAppointments([...appointments, newAppointment]);
        setFormData({ patientId: "", doctorId: "", appointmentDate: "", reason: "" });
        alert("Appointment booked successfully!");
      })
      .catch((err) => {
        console.error("Error adding appointment:", err);
        alert("Error booking appointment");
      });
  };

  return (
    <div className="appointments-page">
      <h1>📅 Appointments</h1>

      <div className="appointments-list">
        <h2>Upcoming Appointments</h2>
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.patient?.name || "Unknown"}</td>
                <td>{a.doctor?.name || "Unknown"}</td>
                <td>{new Date(a.appointmentDate).toLocaleString()}</td>
                <td>{a.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="add-appointment">
        <h2>Book Appointment</h2>
        <form onSubmit={handleSubmit}>
          <select name="patientId" value={formData.patientId} onChange={handleChange} required>
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select name="doctorId" value={formData.doctorId} onChange={handleChange} required>
            <option value="">Select Doctor</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} - {d.specialization}
              </option>
            ))}
          </select>

          <input type="datetime-local" name="appointmentDate" value={formData.appointmentDate} onChange={handleChange} required />
          <input type="text" name="reason" placeholder="Reason for Appointment" value={formData.reason} onChange={handleChange} required />
          <button type="submit">Book Appointment</button>
        </form>
      </div>
    </div>
  );
};

export default Appointments;
