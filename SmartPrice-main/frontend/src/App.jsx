import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import { isLoggedIn } from './utils/auth';

export default function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          {/* "/" → conditionally redirect based on auth status */}
          <Route
            path="/"
            element={isLoggedIn() ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />}
          />

          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected route — ProtectedRoute handles the guard */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </Router>
  );
}