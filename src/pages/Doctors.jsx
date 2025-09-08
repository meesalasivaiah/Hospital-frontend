import { useEffect, useState } from "react";
import "../styles/doctors.css";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    experience: "",
    contact: ""
  });

  const token = localStorage.getItem("token"); // ✅ JWT token from login

  // ✅ Fetch doctors
  useEffect(() => {
    fetch("http://localhost:8032/api/doctors", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch doctors");
        return res.json();
      })
      .then((data) => setDoctors(data))
      .catch((err) => console.error("Error fetching doctors:", err));
  }, [token]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Add new doctor
  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("https://hospital-backend-1q9b.onrender.com/api/doctors", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}` // ✅ include token
      },
      body: JSON.stringify(formData)
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to add doctor");
        return res.json().catch(() => null); // ✅ handle empty response
      })
      .then((newDoctor) => {
        if (newDoctor) {
          setDoctors([...doctors, newDoctor]);
        } else {
          // fallback: refetch doctors
          fetch("http://localhost:8032/api/doctors", {
            headers: { "Authorization": `Bearer ${token}` }
          })
            .then((res) => res.json())
            .then((data) => setDoctors(data));
        }
        setFormData({ name: "", specialization: "", experience: "", contact: "" });
      })
      .catch((err) => console.error("Error adding doctor:", err));
  };

  return (
    <div className="doctors-page">
      <h1>🩺 Doctors</h1>

      {/* Doctor List */}
      <div className="doctors-list">
        <h2>Available Doctors</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
              <th>Experience (Years)</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((d, index) => (
              <tr key={index}>
                <td>{d.name}</td>
                <td>{d.specialization}</td>
                <td>{d.experience}</td>
                <td>{d.contact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Doctor Form */}
      <div className="add-doctor">
        <h2>Add New Doctor</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="specialization"
            placeholder="Specialization"
            value={formData.specialization}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="experience"
            placeholder="Experience (Years)"
            value={formData.experience}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="contact"
            placeholder="Contact Number"
            value={formData.contact}
            onChange={handleChange}
            required
          />
          <button type="submit">Add Doctor</button>
        </form>
      </div>
    </div>
  );
};

export default Doctors;
