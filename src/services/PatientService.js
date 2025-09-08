import axios from "axios";

const API_URL = "https://hospital-backend-1q9b.onrender.com/api/patients";

class PatientService {
  getAllPatients(token) {
    return axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  getPatientById(id, token) {
    return axios.get(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  createPatient(patient, token) {
    return axios.post(API_URL, patient, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  updatePatient(id, patient, token) {
    return axios.put(`${API_URL}/${id}`, patient, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  deletePatient(id, token) {
    return axios.delete(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
}

export default new PatientService();
