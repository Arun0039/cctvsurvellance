import React, { useEffect, useState } from 'react';
import { getDraftConfig, saveDraftConfig } from '../../services/siteStore';

const EMPTY_FIELD = {
  field_key: '',
  field_type: 'text',
  label: '',
  placeholder: '',
  help_text: '',
  is_required: false,
  is_active: true,
  optionsText: '',
};

export default function FormBuilder() {
  const [fields, setFields] = useState([]);
  const [form, setForm] = useState(EMPTY_FIELD);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setFields(getDraftConfig().formFields || []);
  }, []);

  const persist = (next) => {
    setFields(next);
    const cfg = getDraftConfig();
    saveDraftConfig({ ...cfg, formFields: next });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      id: editingId || Date.now(),
      field_key: form.field_key.trim().toLowerCase().replace(/\s+/g, '_'),
      field_type: form.field_type,
      label: form.label,
      placeholder: form.placeholder,
      help_text: form.help_text,
      is_required: form.is_required,
      is_active: form.is_active,
      options:
        form.field_type === 'select'
          ? form.optionsText.split(',').map((s) => s.trim()).filter(Boolean)
          : [],
    };

    if (editingId) {
      persist(fields.map((f) => (f.id === editingId ? payload : f)));
    } else {
      persist([...fields, payload]);
    }
    setForm(EMPTY_FIELD);
    setEditingId(null);
  };

  const handleEdit = (f) => {
    setEditingId(f.id);
    setForm({
      field_key: f.field_key,
      field_type: f.field_type,
      label: f.label,
      placeholder: f.placeholder || '',
      help_text: f.help_text || '',
      is_required: f.is_required,
      is_active: f.is_active !== false,
      optionsText: (f.options || []).join(', '),
    });
  };

  const handleMove = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= fields.length) return;
    const copy = [...fields];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    persist(copy);
  };

  const handleDelete = (id) => {
    persist(fields.filter((f) => f.id !== id));
  };

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <h1 style={{ margin: 0 }}>Enquiry Form Builder</h1>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Configured Fields</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Key</th>
              <th>Label</th>
              <th>Type</th>
              <th>Required</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fields.map((f, idx) => (
              <tr key={f.id}>
                <td>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleMove(idx, -1)}>↑</button>{' '}
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleMove(idx, 1)}>↓</button>
                </td>
                <td><code>{f.field_key}</code></td>
                <td>{f.label}</td>
                <td>{f.field_type}</td>
                <td>{f.is_required ? 'Yes' : 'No'}</td>
                <td style={{ display: 'flex', gap: '0.4rem' }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEdit(f)}>Edit</button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(f.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleSubmit} className="card form-grid">
        <h3 style={{ margin: 0 }}>{editingId ? 'Edit Form Field' : 'Add Form Field'}</h3>
        <div className="features-grid">
          <div className="form-group">
            <label className="form-label">Field Key *</label>
            <input
              className="form-control"
              required
              placeholder="e.g. camera_count"
              value={form.field_key}
              onChange={(e) => setForm({ ...form, field_key: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Label *</label>
            <input
              className="form-control"
              required
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Field Type</label>
            <select
              className="form-control"
              value={form.field_type}
              onChange={(e) => setForm({ ...form, field_type: e.target.value })}
            >
              <option value="text">Text</option>
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="textarea">Textarea</option>
              <option value="select">Select Dropdown</option>
              <option value="checkbox">Checkbox</option>
              <option value="date">Date</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Placeholder</label>
            <input
              className="form-control"
              value={form.placeholder}
              onChange={(e) => setForm({ ...form, placeholder: e.target.value })}
            />
          </div>
        </div>

        {form.field_type === 'select' && (
          <div className="form-group">
            <label className="form-label">Dropdown Options (comma-separated)</label>
            <input
              className="form-control"
              placeholder="Home, Office, Warehouse"
              value={form.optionsText}
              onChange={(e) => setForm({ ...form, optionsText: e.target.value })}
            />
          </div>
        )}

        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input
            type="checkbox"
            checked={form.is_required}
            onChange={(e) => setForm({ ...form, is_required: e.target.checked })}
          />
          <span>Required field</span>
        </label>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update Field' : 'Add Field'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FIELD);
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
