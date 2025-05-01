import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import AdminPanel from "./pages/AdminPanel";
import PortfolioPage from "./pages/PortfolioPage";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import VisitorStats from "./components/VisitorStats";
import CsrfDemoForm from "./components/CsrfDemoForm";
import { AuthProvider } from "./lib/AuthContext.jsx";
import { Analytics } from "@vercel/analytics/react";
import React, { useEffect } from 'react';
import { incrementVisitorCount, pingOnlineUser } from './lib/api';

function App() {
  useEffect(() => {
    incrementVisitorCount();
    pingOnlineUser();
  }, []);
  return (
    <AuthProvider>
      <Router>
        <Header />
        <div style={{display:'flex', justifyContent:'center'}}>
          <VisitorStats />
        </div>
        <Routes>
          <Route path="/" element={
            <>
              <PortfolioPage />
              <CsrfDemoForm />
            </>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
        </Routes>
        <Footer />
      </Router>
      <Analytics />
    </AuthProvider>
  );
}

export default App;
