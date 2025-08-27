import { StrictMode, React } from "react";
import { createRoot, ReactDOM } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./context/AuthProvider.jsx";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        {/* The App component will contain our main application logic */}
        {/* It will be wrapped in AuthProvider to provide authentication context */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
