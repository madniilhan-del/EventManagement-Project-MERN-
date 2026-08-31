
import api from "./Axios.js";
import { refreshApi } from "./Axios.js";

export const registeredUser = (data) => {
  return api.post("/auth/register", data);
};


export const loginUser = (data) => {
  return api.post("/auth/login", data);
};


export const getme = () => {
  return api.get("/auth/me");
};


export const refreshAccessToken = () => {
  return refreshApi.get("/auth/refreshtoken");
};

export const logOutUser = () => {
  return api.get("/auth/logout");
};


export const logOutAllDevices = () => {
  return api.get("/auth/logoutall");
};


export const verifyEmail = (data) => {
  return api.post("/auth/verify", data);
};

export const forgotPassword = (data) => {
  return api.post("/auth/forgotpass", data);
};


export const resetPassword = (token, data) => {
  return api.put(`/auth/resetpassword/${token}`, data);
};
