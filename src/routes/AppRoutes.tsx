import { type ReactNode } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';
import DashboardLayout from '../components/DashboardLayout';
import StaffDashboard from '../pages/staff/StaffDashboard';
import ApplyLeave from '../pages/staff/ApplyLeave';
import StaffLeaveHistory from '../pages/staff/StaffLeaveHistory';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminApprovalPanel from '../pages/admin/AdminApprovalPanel';
import EmployeeDetails from '../pages/admin/EmployeeDetails';
import Profile from '../pages/Profile';
import ModifyProfile from '../pages/ModifyProfile';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: ('staff' | 'admin')[];
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const { currentUser, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>;
  }

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }
  
  const role = currentUser.role;
  
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={`/${role}/dashboard`} replace />;
  }
  
  return <DashboardLayout>{children}</DashboardLayout>;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      
      {/* Profile Route */}
      <Route 
        path="/profile" 
        element={<ProtectedRoute><Profile /></ProtectedRoute>} 
      />
      <Route 
        path="/profile/edit" 
        element={<ProtectedRoute><ModifyProfile /></ProtectedRoute>} 
      />

      {/* Staff Routes */}
      <Route 
        path="/staff/dashboard" 
        element={<ProtectedRoute allowedRoles={['staff']}><StaffDashboard /></ProtectedRoute>} 
      />
      <Route 
        path="/staff/apply" 
        element={<ProtectedRoute allowedRoles={['staff']}><ApplyLeave /></ProtectedRoute>} 
      />
      <Route 
        path="/staff/history" 
        element={<ProtectedRoute allowedRoles={['staff']}><StaffLeaveHistory /></ProtectedRoute>} 
      />

      {/* Admin Routes */}
      <Route 
        path="/admin/dashboard" 
        element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} 
      />
      <Route 
        path="/admin/approval" 
        element={<ProtectedRoute allowedRoles={['admin']}><AdminApprovalPanel /></ProtectedRoute>} 
      />
      <Route 
        path="/admin/employees" 
        element={<ProtectedRoute allowedRoles={['admin']}><EmployeeDetails /></ProtectedRoute>} 
      />

      {/* Redirect all other paths to login */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
