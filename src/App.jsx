import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Chat from './components/Chat';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleLogin = (userData) => {
    // Login successful - set user data
    setUser({
      username: userData.username,
      displayName: userData.displayName,
      token: userData.token
    });
    setIsLoggedIn(true);
  };

  const handleRegister = (userData) => {
    // Registration successful - redirect to login page
    setShowRegister(false);
    // Optional: Show success message
    alert('Registration successful! Please login with your credentials.');
  };

  const handleShowRegister = () => {
    setShowRegister(true);
  };

  const handleBackToLogin = () => {
    setShowRegister(false);
  };

  // Check for existing session on app load
  useEffect(() => {
    const checkExistingSession = async () => {
      const token = localStorage.getItem('authToken');
      
      if (token) {
        try {
          // Verify token with backend
          const response = await fetch('http://localhost:8080/api/auth/verify', {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            }
          });

          if (response.ok) {
            const userData = await response.json();
            setUser({
              username: userData.username,
              displayName: userData.displayName,
              token: token
            });
            setIsLoggedIn(true);
          } else {
            // Token is invalid, remove it
            localStorage.removeItem('authToken');
          }
        } catch (error) {
          console.error('Session verification failed:', error);
          localStorage.removeItem('authToken');
        }
      }
      
      setLoading(false);
    };

    checkExistingSession();
  }, []);

  const handleLogout = () => {
    // Clear JWT token from localStorage
    localStorage.removeItem('authToken');
    setIsLoggedIn(false);
    setUser(null);
  };

  // Show loading screen while checking session
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#05549e] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {isLoggedIn ? (
        <Chat user={user} onLogout={handleLogout} />
      ) : showRegister ? (
        <Register onRegister={handleRegister} onBackToLogin={handleBackToLogin} />
      ) : (
        <Login onLogin={handleLogin} onShowRegister={handleShowRegister} />
      )}
    </div>
  );
}

export default App;
