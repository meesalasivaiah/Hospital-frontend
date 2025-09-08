import axios from "axios";

const API_URL = "https://hospital-backend-1q9b.onrender.com/api/appointments";

class AppointmentService {
  getAllAppointments(token) {
    return axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  getAppointmentById(id, token) {
    return axios.get(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  createAppointment(appointment, token) {
    return axios.post(API_URL, appointment, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  updateAppointment(id, appointment, token) {
    return axios.put(`${API_URL}/${id}`, appointment, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  deleteAppointment(id, token) {
    return axios.delete(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
}

export default new AppointmentService();
