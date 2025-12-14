import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SignUpPage } from './pages/SignUpPage';
import { SignInPage } from './pages/SignInPage';
import { ApplicationPage } from './pages/ApplicationPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import './App.css';

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route 
        path="/" 
        element={
          user ? <Navigate to="/app" replace /> : <Navigate to="/signin" replace />
        } 
      />
      <Route 
        path="/signup" 
        element={
          user ? <Navigate to="/app" replace /> : <SignUpPage />
        } 
      />
      <Route 
        path="/signin" 
        element={
          user ? <Navigate to="/app" replace /> : <SignInPage />
        } 
      />
      <Route 
        path="/app" 
        element={
          <ProtectedRoute>
            <ApplicationPage />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;