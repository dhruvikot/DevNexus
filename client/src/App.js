import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/layout/Navbar';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Files from './pages/Files';
import Users from './pages/Users';
import Utilities from './pages/Utilities';
import API from './pages/API';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoadingSpinner from './components/ui/LoadingSpinner';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900 transition-colors duration-200">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              <Route path="*" element={
                <>
                  <Navbar />
                  
                  <main className="min-h-screen bg-secondary-50 dark:bg-secondary-900 overflow-x-hidden">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
                        <Routes>
                          <Route path="/" element={
                            <ProtectedRoute>
                              <Dashboard />
                            </ProtectedRoute>
                          } />
                          
                          <Route path="/profile" element={
                            <ProtectedRoute>
                              <Profile />
                            </ProtectedRoute>
                          } />
                          
                          <Route path="/files" element={
                            <ProtectedRoute>
                              <Files />
                            </ProtectedRoute>
                          } />
                          
                          <Route path="/users" element={
                            <ProtectedRoute>
                              <Users />
                            </ProtectedRoute>
                          } />
                          
                          <Route path="/utilities" element={
                            <ProtectedRoute>
                              <Utilities />
                            </ProtectedRoute>
                          } />
                          
                          <Route path="/api" element={
                            <ProtectedRoute>
                              <API />
                            </ProtectedRoute>
                          } />
                          
                          <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </div>
                  </main>
                </>
              } />
            </Routes>
          </AnimatePresence>
        </div>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'var(--toast-bg)',
              color: 'var(--toast-color)',
            },
          }}
        />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
