import { createContext } from "react";

const AuthContext = createContext({
  token: null,
  user: null,
  loading: true,
  login: (email, password) => {},
  register: (name, email, password, role) => {},
  logout: () => {},
  updateTokenAndUser: (newToken, newUser) => {},
}); // Create a context for authentication
// This context will be used to provide authentication state and functions throughout the application
// It allows components to access authentication data without prop drilling

export default AuthContext;
