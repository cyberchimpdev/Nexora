import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("nexora_access");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      localStorage.getItem("nexora_refresh")
    ) {
      originalRequest._retry = true;

      try {
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/accounts/token/refresh/`,
          {
            refresh: localStorage.getItem("nexora_refresh"),
          },
        );

        localStorage.setItem("nexora_access", data.access);
        originalRequest.headers.Authorization = `Bearer ${data.access}`;

        return api(originalRequest);
      } catch {
        localStorage.removeItem("nexora_access");
        localStorage.removeItem("nexora_refresh");
        localStorage.removeItem("nexora_user");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  },
);

export default api;
