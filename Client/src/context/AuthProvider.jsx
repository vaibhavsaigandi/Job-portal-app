// client/src/context/AuthProvider.js

import React, { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode"; // Correct import for jwt-decode v4+
import AuthContext from "./AuthContext";
// We will need axios for API calls later, so we can import it now.

import api from "../utils/api";

// The AuthProvider component will wrap our application and provide the auth context.
const AuthProvider = ({ children }) => {
  // We use useState to hold our authentication state.
  // We initialize the token from localStorage, so the state persists across page refreshes.
  const [token, setToken] = useState(localStorage.getItem("token"));
  // The user object, derived from the token.
  const [user, setUser] = useState(null);
  // A loading state to handle the initial check for a token. This prevents a "flash"
  // of the login page for an already authenticated user on page load.
  const [loading, setLoading] = useState(true);

  // useEffect is used for side effects. This effect runs once when the component
  // mounts, thanks to the empty dependency array [].
  useEffect(() => {
    // If a token exists in our state (meaning it was found in localStorage)...
    if (token) {
      try {
        // Decode the token to get the payload.
        const decodedUser = jwtDecode(token);
        console.log("decodeduser", decodedUser);
        // const res = api.get(`/profile/${decodedUser.userId}`);
        // The decoded payload contains the user's ID and role, which we set in our state.
        setUser((prev) => ({
          ...prev, // preserve any fields like resumeUrl
          id: decodedUser.userId,
          role: decodedUser.role,
          name: decodedUser.name,
          email: decodedUser.email,
        }));

        // We also store the token in localStorage for persistence across page reloads.
        localStorage.setItem("token", token);
      } catch (error) {
        // If the token is invalid or expired, jwtDecode will throw an error.
        console.error("Invalid token found in localStorage", error);
        // We clear the invalid token from state and localStorage.
        setUser(null);
        setToken(null);
        localStorage.removeItem("token");
      }
    }
    // We are done with the initial loading process.
    setLoading(false);
  }, [token]); // This effect re-runs if the token changes.

  // --- Functions to be exposed via context ---

  // Login function (to be implemented in a later step)
  const login = async (email, password) => {
    // The actual API call will go here.
    console.log("Login function called with:", email, password);
    // For now, this is a placeholder. In a future task, we will:
    // 1. Make a POST request to /api/auth/login.
    // 2. On success, get the token from the response.
    // 3. Call `setToken(newToken)` and `localStorage.setItem('token', newToken)`.
    // The useEffect will then automatically decode the new token and set the user.
    try {
      const response = await api.post("/auth/login", { email, password });
      const { token } = response.data;
      setToken(token);
      localStorage.setItem("token", token);
    } catch (error) {
      console.error(
        "login failed :)",
        error.response ? error.response.data : error.message
      );
      throw new Error(
        error.response?.data?.message ||
          "Login failed an unexpected error occured during login."
      );
    }
  };

  // Logout function
  const logout = () => {
    // Clear the token from state and localStorage.
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  };

  // Register function (to be implemented in a later step)
  const register = async (name, email, password, role) => {
    try {
      await api.post("/auth/register", { name, email, password, role });
    } catch (error) {
      console.error(
        "Registration failed",
        error.response ? error.response.data : error.message
      );
      throw new Error(error.response?.data?.message || "Registration failed");
    }
    console.log("Register function called with:", name, email, password, role);
    // The actual API call to /api/auth/register will go here.
  };

  const updateTokenAndUser = (newToken, newUser) => {
    // This function updates the token and user state when called.
    localStorage.setItem("token", newToken); // Update the token in local storage.
    setToken(newToken); // Update the token in state.
    setUser(newUser); // Update the user in state.
  };

  // We assemble the context value object. This is what consuming components will receive.
  const authContextValue = {
    token,
    user,
    loading,
    login,
    logout,
    register,
    updateTokenAndUser, // This is the new function to update token and user.
  };

  // The Provider component makes the authContextValue available to any
  // child components that are nested inside it.
  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
