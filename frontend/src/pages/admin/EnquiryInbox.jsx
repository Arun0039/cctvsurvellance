import React, { useEffect, useState } from 'react';
import { getEnquiries } from '../../services/siteStore';
import { retryEnquirySpreadsheetSync } from '../../services/spreadsheetService';

export default function EnquiryInbox() {
  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState('');
  const [syncStatus, setSyncStatus] = useState('');
  const [selected, setSelected] = useState(null);

  const load = () => setEnquiries(getEnquiries());

  useEffect(() => {
    load();
  }, []);

  const filtered = enquiries.filter((e) => {
    if (syncStatus && e.sync_status !== syncStatus) return false;
    if (search.trim()) {
      const term = search.toLowerCase();
      const hay = `${e.submission_id} ${JSON.stringify(e.responses)}`.toLowerCase();
      if (!hay.includes(term)) return false;
    }
    return true;
  });

  const handleRetry = async (submissionId) => {
    await retryEnquirySpreadsheetSync(submissionId);
    load();
  };

  const handleExportCsv = () => {
    const headers = ['Submission ID', 'Submitted At', 'Full Name', 'Email', 'Phone', 'Sync Status', 'All Responses'];
    const rows = filtered.map((e) => [
      e.submission_id,
      e.submitted_at,
      e.responses?.full_name || '',
      e.responses?.email || '',
      e.responses?.phone || '',
      e.sync_status,
      JSON.stringify(e.responses).replace(/"/g, '""'),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.map((v) => `"${v}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'enquiries.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div className="admin-topbar">
        <h1 style={{ margin: 0 }}>Enquiry Inbox</h1>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleExportCsv}>
          Export CSV
        </button>
      </div>

      <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <input
          className="form-control"
          style={{ maxWidth: 280 }}
          placeholder="Search name, email, phone, ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="form-control"
          style={{ maxWidth: 180 }}
          value={syncStatus}
          onChange={(e) => setSyncStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="synced">Synced</option>
          <option value="failed">Failed</option>
          <option value="local_only">Local Only</option>
        </select>
      </div>

      <div className="card">
        {filtered.length === 0 ? (
          <p style={{ color: '#64748b' }}>No enquiries found.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Submission ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Sheet Status</th>
                <th>Submitted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((enq) => (
                <tr key={enq.submission_id}>
                  <td><code>{enq.submission_id}</code></td>
                  <td>{enq.responses?.full_name || '—'}</td>
                  <td>{enq.responses?.email || '—'}</td>
                  <td>{enq.responses?.phone || '—'}</td>
                  <td>
                    <span className={`badge badge-${enq.sync_status === 'synced' ? 'success' : enq.sync_status === 'failed' ? 'failed' : 'pending'}`}>
                      {enq.sync_status}
                    </span>
                  </td>
                  <td>{new Date(enq.submitted_at).toLocaleString()}</td>
                  <td style={{ display: 'flex', gap: '0.4rem' }}>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelected(enq)}>
                      View
                    </button>
                    {enq.sync_status !== 'synced' && (
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => handleRetry(enq.submission_id)}>
                        Retry Sync
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selected && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0 }}>Enquiry {selected.submission_id}</h3>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelected(null)}>
              Close
            </button>
          </div>
          {selected.sync_error && (
            <div className="alert alert-error" style={{ marginTop: '0.75rem' }}>
              Sync Error: {selected.sync_error}
            </div>
          )}
          <pre style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', overflowX: 'auto' }}>
            {JSON.stringify(selected.responses, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
