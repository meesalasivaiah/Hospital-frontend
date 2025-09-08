// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://hospital-backend-1q9b.onrender.com/api", // your backend base URL
});

// Attach JWT token to every request if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// (Optional) handle 401 errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.error("Unauthorized - maybe token expired");
      localStorage.removeItem("token");
      // redirect to login page if you want:
      // window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
  