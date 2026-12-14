import React, { useEffect, useState } from 'react';
import { getDraftConfig, saveDraftConfig } from '../../services/siteStore';
import ImageUploader from '../../components/admin/ImageUploader';

const EMPTY_PROJECT = {
  title: '',
  category: 'Commercial',
  location: '',
  image_url: '',
  description: '',
  is_enabled: true,
};

export default function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const cfg = getDraftConfig();
    setProjects(cfg.projects || []);
  }, []);

  const persist = (nextProjects) => {
    setProjects(nextProjects);
    const cfg = getDraftConfig();
    saveDraftConfig({ ...cfg, projects: nextProjects });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      persist(projects.map((p) => (p.id === editingId ? { ...form, id: editingId } : p)));
      setMsg('Project updated in draft.');
    } else {
      const nextId = Date.now();
      persist([...projects, { ...form, id: nextId }]);
      setMsg('Project added to draft.');
    }
    setForm(EMPTY_PROJECT);
    setEditingId(null);
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      category: p.category || '',
      location: p.location || '',
      image_url: p.image_url || '',
      description: p.description || '',
      is_enabled: p.is_enabled !== false,
    });
  };

  const handleToggle = (id) => {
    persist(projects.map((p) => (p.id === id ? { ...p, is_enabled: !p.is_enabled } : p)));
  };

  const handleMove = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    persist(copy);
  };

  const handleDelete = (id) => {
    persist(projects.filter((p) => p.id !== id));
  };

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <h1 style={{ margin: 0 }}>Completed Projects Manager</h1>
      {msg && <div className="alert alert-success">{msg} Click &quot;Publish Changes&quot; in the sidebar to make it live.</div>}

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Projects ({projects.length})</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Image</th>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p, idx) => (
              <tr key={p.id}>
                <td>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleMove(idx, -1)}>↑</button>{' '}
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleMove(idx, 1)}>↓</button>
                </td>
                <td>
                  {p.image_url ? (
                    <img src={p.image_url} alt={p.title} style={{ width: 80, height: 50, objectFit: 'cover', borderRadius: 4 }} />
                  ) : '—'}
                </td>
                <td>{p.title}</td>
                <td>{p.category || '—'}</td>
                <td>
                  <button
                    type="button"
                    className={`badge ${p.is_enabled !== false ? 'badge-success' : 'badge-failed'}`}
                    style={{ border: 'none', cursor: 'pointer' }}
                    onClick={() => handleToggle(p.id)}
                  >
                    {p.is_enabled !== false ? 'Visible' : 'Hidden'}
                  </button>
                </td>
                <td style={{ display: 'flex', gap: '0.4rem' }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEdit(p)}>Edit</button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleSubmit} className="card form-grid">
        <h3 style={{ margin: 0 }}>{editingId ? 'Edit Completed Project' : 'Add Completed Project'}</h3>
        <div className="features-grid">
          <div className="form-group">
            <label className="form-label">Project Title *</label>
            <input
              className="form-control"
              required
              placeholder="e.g. Apex Warehouse 32-Camera System"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <input
              className="form-control"
              placeholder="Commercial / Residential / Industrial"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input
              className="form-control"
              placeholder="e.g. Downtown Avenue"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
        </div>

        <ImageUploader
          label="Project Image *"
          value={form.image_url}
          onChange={(url) => setForm({ ...form, image_url: url })}
        />

        <div className="form-group">
          <label className="form-label">Project Content / Description *</label>
          <textarea
            className="form-control"
            rows={4}
            required
            placeholder="Describe the cameras installed, scope of work, and results..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update Project' : 'Add Project'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_PROJECT);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
