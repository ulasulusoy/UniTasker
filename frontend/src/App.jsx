import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Courses from './pages/Courses';
import Schedule from './pages/Schedule';
import Progress from './pages/Progress';
import Profile from './pages/Profile';

function PrivateRoute({ children }) {
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  return !localStorage.getItem('token') ? children : <Navigate to="/dashboard" replace />;
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <Routes>
            <Route path="/login"     element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register"  element={<PublicRoute><Register /></PublicRoute>} />
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/courses"   element={<PrivateRoute><Courses /></PrivateRoute>} />
            <Route path="/schedule"  element={<PrivateRoute><Schedule /></PrivateRoute>} />
            <Route path="/progress"  element={<PrivateRoute><Progress /></PrivateRoute>} />
            <Route path="/profile"   element={<PrivateRoute><Profile /></PrivateRoute>} />
            <Route path="*"          element={<Navigate to={localStorage.getItem('token') ? "/dashboard" : "/login"} replace />} />
          </Routes>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}
