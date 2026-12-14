import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from '../pages/public/LandingPage';
import AdminLogin from '../pages/admin/AdminLogin';
import AdminLayout from '../components/admin/AdminLayout';
import Dashboard from '../pages/admin/Dashboard';
import ContentSettings from '../pages/admin/ContentSettings';
import ProjectsManager from '../pages/admin/ProjectsManager';
import CarouselManager from '../pages/admin/CarouselManager';
import FormBuilder from '../pages/admin/FormBuilder';
import GoogleSheetsSettings from '../pages/admin/GoogleSheetsSettings';
import EnquiryInbox from '../pages/admin/EnquiryInbox';
import { isAdminAuthenticated } from '../services/siteStore';

function ProtectedAdminRoute({ children }) {
  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="content" element={<ContentSettings />} />
        <Route path="projects" element={<ProjectsManager />} />
        <Route path="carousel" element={<CarouselManager />} />
        <Route path="form-builder" element={<FormBuilder />} />
        <Route path="google-sheets" element={<GoogleSheetsSettings />} />
        <Route path="enquiries" element={<EnquiryInbox />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
