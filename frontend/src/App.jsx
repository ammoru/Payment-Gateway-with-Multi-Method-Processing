import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import { AuthContext } from './context/AuthContext';
import './App.css';

function App() {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const storedAuth = localStorage.getItem('auth');
    if (storedAuth) {
      try {
        setAuth(JSON.parse(storedAuth));
      } catch (e) {
        localStorage.removeItem('auth');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (authData) => {
    setAuth(authData);
    localStorage.setItem('auth', JSON.stringify(authData));
  };

  const handleLogout = () => {
    setAuth(null);
    localStorage.removeItem('auth');
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ auth, handleLogin, handleLogout }}>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={auth ? <Dashboard /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/dashboard/transactions"
            element={auth ? <Transactions /> : <Navigate to="/login" replace />}
          />
          <Route path="/" element={<Navigate to={auth ? '/dashboard' : '/login'} replace />} />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
