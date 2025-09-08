import { useEffect, useState } from "react";
import "../styles/patients.css";

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    contact: ""
  });

  // ✅ Get JWT token from localStorage (saved after login)
  const token = localStorage.getItem("token");

  // ✅ Fetch patients from backend (with token)
  useEffect(() => {
    fetch("http://localhost:8032/api/patients", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch patients");
        return res.json();
      })
      .then((data) => setPatients(data))
      .catch((err) => console.error("Error fetching patients:", err));
  }, [token]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Add new patient
  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("https://hospital-backend-1q9b.onrender.com/api/patients", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` // 🔑 send JWT
      },
      body: JSON.stringify(formData)
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to add patient");
        return res.json();
      })
      .then((newPatient) => {
        setPatients([...patients, newPatient]);
        setFormData({ name: "", age: "", gender: "", contact: "" }); // reset form
      })
      .catch((err) => console.error("Error adding patient:", err));
  };

  return (
    <div className="patients-page">
      <h1>👨‍⚕️ Patients</h1>

      {/* Patient List */}
      <div className="patients-list">
        <h2>Registered Patients</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p, index) => (
              <tr key={index}>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.contact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Patient Form */}
      <div className="add-patient">
        <h2>Add New Patient</h2>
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
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
          </select>
          <input
            type="text"
            name="contact"
            placeholder="Contact Number"
            value={formData.contact}
            onChange={handleChange}
            required
          />
          <button type="submit">Add Patient</button>
        </form>
      </div>
    </div>
  );
};

export default Patients;
