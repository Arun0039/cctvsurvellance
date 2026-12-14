import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  FileSpreadsheet,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Palette,
  Rocket,
  SlidersHorizontal,
} from 'lucide-react';
import { logoutAdminLocal, publishDraftConfig } from '../../services/siteStore';

export default function AdminLayout() {
  const navigate = useNavigate();
  const [publishMsg, setPublishMsg] = useState('');

  const handlePublish = () => {
    publishDraftConfig();
    setPublishMsg('Changes published to the live public page!');
    setTimeout(() => setPublishMsg(''), 4000);
  };

  const handleLogout = () => {
    logoutAdminLocal();
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div style={{ fontWeight: 700, fontSize: '1.1rem', padding: '0.5rem 0.85rem', color: '#fff' }}>
          Admin Console
        </div>

        <NavLink to="/admin" end className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>
        <NavLink to="/admin/content" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
          <Palette size={18} /> Branding &amp; About Us
        </NavLink>
        <NavLink to="/admin/projects" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
          <FolderKanban size={18} /> Completed Projects
        </NavLink>
        <NavLink to="/admin/carousel" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
          <SlidersHorizontal size={18} /> Banner Carousel
        </NavLink>
        <NavLink to="/admin/form-builder" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
          <ListChecks size={18} /> Form Builder
        </NavLink>
        <NavLink to="/admin/google-sheets" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
          <FileSpreadsheet size={18} /> Spreadsheet Setup
        </NavLink>
        <NavLink to="/admin/enquiries" className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}>
          <Inbox size={18} /> Enquiry Inbox
        </NavLink>

        <div style={{ marginTop: 'auto', display: 'grid', gap: '0.5rem', paddingTop: '1rem' }}>
          <a
            href="/?preview=draft"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <ExternalLink size={15} /> Preview Draft
          </a>
          <button type="button" className="btn btn-primary btn-sm" onClick={handlePublish}>
            <Rocket size={15} /> Publish Changes
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogout}>
            <LogOut size={15} /> Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        {publishMsg && <div className="alert alert-success">{publishMsg}</div>}
        <Outlet />
      </main>
    </div>
  );
}
