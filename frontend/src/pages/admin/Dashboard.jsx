import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDraftConfig, getEnquiries } from '../../services/siteStore';

export default function Dashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [config, setConfig] = useState(null);

  useEffect(() => {
    setEnquiries(getEnquiries());
    setConfig(getDraftConfig());
  }, []);

  const syncedCount = enquiries.filter((e) => e.sync_status === 'synced').length;
  const failedCount = enquiries.filter((e) => e.sync_status === 'failed').length;
  const recent = enquiries.slice(0, 5);

  return (
    <div>
      <div className="admin-topbar">
        <h1 style={{ margin: 0 }}>Dashboard</h1>
        <a href="/" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
          View Live Site
        </a>
      </div>

      <div className="features-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="card">
          <div style={{ color: '#64748b', fontSize: '0.85rem' }}>Total Enquiries</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>{enquiries.length}</div>
        </div>
        <div className="card">
          <div style={{ color: '#64748b', fontSize: '0.85rem' }}>Synced to Sheet</div>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: '#166534' }}>{syncedCount}</div>
        </div>
        <div className="card">
          <div style={{ color: '#64748b', fontSize: '0.85rem' }}>Failed Sync</div>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: '#991b1b' }}>{failedCount}</div>
        </div>
        <div className="card">
          <div style={{ color: '#64748b', fontSize: '0.85rem' }}>Completed Projects</div>
          <div style={{ fontSize: '2rem', fontWeight: 700 }}>{config?.projects?.length || 0}</div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0 }}>Recent Enquiries</h3>
          <Link to="/admin/enquiries" className="btn btn-secondary btn-sm">View All</Link>
        </div>
        {recent.length === 0 ? (
          <p style={{ color: '#64748b' }}>No enquiries submitted yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Spreadsheet Status</th>
                <th>Submitted</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((e) => (
                <tr key={e.submission_id}>
                  <td><code>{e.submission_id}</code></td>
                  <td>{e.responses?.full_name || '—'}</td>
                  <td>{e.responses?.email || '—'}</td>
                  <td>
                    <span className={`badge badge-${e.sync_status === 'synced' ? 'success' : e.sync_status === 'failed' ? 'failed' : 'pending'}`}>
                      {e.sync_status}
                    </span>
                  </td>
                  <td>{new Date(e.submitted_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
