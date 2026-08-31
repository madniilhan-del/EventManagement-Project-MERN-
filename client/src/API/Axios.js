import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

 const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const refreshApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

export const getAccessToken = () => {
  return accessToken;
};

// =========================
// REQUEST INTERCEPTOR
// =========================

api.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// =========================
// REFRESH TOKEN
// =========================

let refreshPromise = null;

api.interceptors.response.use(
  (response) => {
    return response;
  },

  async (error) => {

    const originalRequest = error.config;

    // Network error
    if (!error.response) {
      return Promise.reject(error);
    }

    // No request config
    if (!originalRequest) {
      return Promise.reject(error);
    }

    // =========================
    // AUTH ROUTES
    // Don't refresh on these
    // =========================

    const url = originalRequest.url || "";

    const isAuthRoute =
      url.includes("/auth/login") ||
      url.includes("/auth/register") ||
      url.includes("/auth/refreshtoken") ||
      url.includes("/auth/verify") ||
      url.includes("/auth/forgotpass") ||
      url.includes("/auth/resetpassword");

    // =========================
    // Only refresh on 401
    // =========================

    if (
      error.response.status === 401 &&
      !isAuthRoute &&
      !originalRequest._retry
    ) {

      originalRequest._retry = true;

      try {

        if (!refreshPromise) {

          refreshPromise = refreshApi
            .get("/auth/refreshtoken")
            .finally(() => {
              refreshPromise = null;
            });
        }

        const response = await refreshPromise;

        const newAccessToken = response.data.accessToken;

        setAccessToken(newAccessToken);

        // Retry original request
        return api(originalRequest);

      } catch (refreshError) {

        setAccessToken(null);

        refreshPromise = null;

        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;