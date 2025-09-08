import axios from "axios";

const API_URL = "https://hospital-backend-1q9b.onrender.com/api/queue";

class QueueService {
  getQueue(token) {
    return axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  addToQueue(queueEntry, token) {
    return axios.post(API_URL, queueEntry, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  callNextPatient(doctorId, token) {
    return axios.post(`${API_URL}/next/${doctorId}`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  removeFromQueue(id, token) {
    return axios.delete(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
}

export default new QueueService();
