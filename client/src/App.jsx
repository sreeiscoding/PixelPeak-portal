import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import DesignerDashboard from './pages/DesignerDashboard';
import './App.css'

function App() {
  // Simple role check - in real app, decode JWT
  const role = localStorage.getItem('role'); // Assume stored on login

  return (
    <Router>
      <Routes>
        <Route path="/admin" element={role === 'admin' ? <AdminDashboard /> : <div>Access Denied</div>} />
        <Route path="/designer" element={role === 'designer' ? <DesignerDashboard /> : <div>Access Denied</div>} />
        <Route path="/" element={<div>Welcome</div>} />
      </Routes>
    </Router>
  )
}

export default App
