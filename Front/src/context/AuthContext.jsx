import React, { createContext, useState, useEffect } from "react";
import axios from "axios";


export const AuthContext = createContext();


const client = axios.create({
  baseURL: "http://localhost:8000/api/vp/", 
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 

 
  const sign_up = async (username, password, confirmPassword, email) => {
    try {
      const response = await client.post("/sign_up", {
        username,
        password,
        confirmPassword,
        email,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? new Error(error.response.data.error || "Server error")
        : new Error("Network error");
    }
  };

  const sign_in = async (username, password) => {
    try {
      const response = await client.post("/sign_in", {
        username,
        password,
      });

      console.log("SIGN IN RESPONSE:", response.data); // debug

      if (response.status !== 200) {
        throw new Error(response.data?.message || "Sign in failed");
      }

   
      const { username: receivedUsername } = response.data;

      // Save username in localStorage
      localStorage.setItem("username", receivedUsername);
      setUser({ username: receivedUsername });

      return response.data;
    } catch (error) {
      throw error.response
        ? new Error(error.response.data.error || "Server error")
        : new Error("Network error");
    }
  };

  // auto load user from localStorage on refresh
  useEffect(() => {
    const username = localStorage.getItem("username");
    if (username) {
      setUser({ username });
    }
  }, []);

  const data = {
    user,
    sign_up,
    sign_in,
  };

  return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>;
};
