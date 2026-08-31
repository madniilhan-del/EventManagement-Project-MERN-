import React, { createContext, useState, useEffect, useContext } from 'react'
import {
  registeredUser,
  loginUser,
  logOutUser,
  logOutAllDevices,
  getme,
  refreshAccessToken
} from '../API/AuthAPI.js'

import { setAccessToken } from '../API/Axios.js'

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const register = async (userData) => {
    try {
      const res = await registeredUser(userData);
      return res.data;
    } catch (error) {
      throw error;
    }
  };

  const Login = async (email, password) => {
    try {
      const res = await loginUser({ email, password });
      setAccessToken(res.data.accessToken);
      setUser(res.data.user);
      return res.data;
    } catch (error) {
      throw error;
    }
  };

  const logOut = async () => {
    try {
      await logOutUser();
      setAccessToken(null);
      setUser(null);
    } catch (error) {
      console.error(error);
    }
  };

  const logOutAll = async () => {
    try {
      await logOutAllDevices();
      setAccessToken(null);
      setUser(null);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchCurrentUser = async () => {
    try {
      console.log("Step 1:  fetchCurrent user")
      const refreshRes = await refreshAccessToken();
         console.log("🟢 Step 2: refresh success:", refreshRes.data)
      const newToken = refreshRes.data.accessToken;
      setAccessToken(newToken);

      const res = await getme();
        console.log("🟢 Step 3: getme success:", res.data)
      setUser(res.data.user);
    } catch (error) {
    console.log("🔴 ERROR status:", error.response?.status)
    console.log("🔴 ERROR data:", error.response?.data)
    console.log("🔴 ERROR message:", error.message)
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        Login,
        logOut,
        logOutAll
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};