import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import './App.css';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import PostJob from './pages/admin/PostJob';
import AdminJobList from './pages/admin/AdminJobList';
import AdminApplicants from './pages/admin/AdminApplicants';
import StudentDashboard from './pages/student/StudentDashboard';
import JobBoard from './pages/student/JobBoard';
import AppliedJobs from './pages/student/AppliedJobs';
import Profile from './pages/student/Profile';

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="app-container justify-center items-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to={user.role === 'admin' ? '/admin' : '/student'} />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to={user.role === 'admin' ? '/admin' : '/student'} />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={user && user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />
          <Route path="/admin/post-job" element={user && user.role === 'admin' ? <PostJob /> : <Navigate to="/login" />} />
          <Route path="/admin/jobs" element={user && user.role === 'admin' ? <AdminJobList /> : <Navigate to="/login" />} />
          <Route path="/admin/jobs/:id/applicants" element={user && user.role === 'admin' ? <AdminApplicants /> : <Navigate to="/login" />} />
          
          {/* Student Routes */}
          <Route path="/student" element={user && user.role === 'student' ? <StudentDashboard /> : <Navigate to="/login" />} />
          <Route path="/student/jobs" element={user && user.role === 'student' ? <JobBoard /> : <Navigate to="/login" />} />
          <Route path="/student/applications" element={user && user.role === 'student' ? <AppliedJobs /> : <Navigate to="/login" />} />
          <Route path="/student/profile" element={user && user.role === 'student' ? <Profile /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
