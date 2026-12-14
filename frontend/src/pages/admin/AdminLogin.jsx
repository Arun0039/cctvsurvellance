import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginAdminLocal } from '../../services/siteStore';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (loginAdminLocal(password)) {
      navigate('/admin');
    } else {
      setError('Invalid password. Default password is ChangeMe123!');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '1.5rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: 420 }}>
        <h2 style={{ marginTop: 0 }}>Admin Login</h2>
        <p style={{ color: '#475569', fontSize: '0.92rem' }}>
          Sign in to manage About Us, Completed Projects, Banners, Form Fields, and Spreadsheet settings.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="login-password">Admin Password</label>
            <input
              id="login-password"
              type="password"
              className="form-control"
              required
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Sign In
          </button>
        </form>

        <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>
          <Link to="/" style={{ color: '#2563eb' }}>← Back to Public Site</Link>
        </div>
      </div>
    </div>
  );
}
