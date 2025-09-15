import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { useAuth } from './hooks/useAuth';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Forms from './pages/Forms';
import Components from './pages/Components';
import Tables from './pages/Tables';
import Shop from './pages/Shop';
import Media from './pages/Media';
import Dashboard from './pages/Dashboard';
import API from './pages/API';
import Profile from './pages/Profile';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import './styles/App.css';

function App() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Загрузка...</p>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <div className="App">
        <Routes>
          {/* Публичные маршруты */}
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/" replace /> : <Login />
          } />
          <Route path="/register" element={
            isAuthenticated ? <Navigate to="/" replace /> : <Register />
          } />

          {/* Защищенные маршруты */}
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Home />} />
            <Route path="forms" element={<Forms />} />
            <Route path="components" element={<Components />} />
            <Route path="tables" element={<Tables />} />
            <Route path="shop" element={<Shop />} />
            <Route path="media" element={<Media />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="api" element={<API />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* Редирект для несуществующих маршрутов */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;
