import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Repos from "./pages/Repos";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ minHeight: "100vh", background: "#0d1117" }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/repos" element={<ProtectedRoute><Repos /></ProtectedRoute>} />
            <Route path="*" element={<div style={{ textAlign: "center", color: "#8b949e", marginTop: "100px" }}><h2>404 — Page not found</h2></div>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
