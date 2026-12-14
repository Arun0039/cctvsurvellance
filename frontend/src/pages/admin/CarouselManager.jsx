import React, { useEffect, useState } from 'react';
import { getDraftConfig, saveDraftConfig } from '../../services/siteStore';
import ImageUploader from '../../components/admin/ImageUploader';

const EMPTY_SLIDE = {
  heading: '',
  description: '',
  desktop_image_url: '',
  mobile_image_url: '',
  cta_label: '',
  cta_url: '#enquiry-form',
  is_active: true,
};

export default function CarouselManager() {
  const [slides, setSlides] = useState([]);
  const [form, setForm] = useState(EMPTY_SLIDE);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setSlides(getDraftConfig().banners || []);
  }, []);

  const persist = (next) => {
    setSlides(next);
    const cfg = getDraftConfig();
    saveDraftConfig({ ...cfg, banners: next });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      persist(slides.map((s) => (s.id === editingId ? { ...form, id: editingId } : s)));
    } else {
      persist([...slides, { ...form, id: Date.now() }]);
    }
    setForm(EMPTY_SLIDE);
    setEditingId(null);
  };

  const handleEdit = (slide) => {
    setEditingId(slide.id);
    setForm({
      heading: slide.heading,
      description: slide.description || '',
      desktop_image_url: slide.desktop_image_url,
      mobile_image_url: slide.mobile_image_url || '',
      cta_label: slide.cta_label || '',
      cta_url: slide.cta_url || '#enquiry-form',
      is_active: slide.is_active !== false,
    });
  };

  const handleToggle = (id) => {
    persist(slides.map((s) => (s.id === id ? { ...s, is_active: !s.is_active } : s)));
  };

  const handleMove = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= slides.length) return;
    const copy = [...slides];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    persist(copy);
  };

  const handleDelete = (id) => {
    persist(slides.filter((s) => s.id !== id));
  };

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <h1 style={{ margin: 0 }}>Banner Carousel Manager</h1>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Slides ({slides.length})</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Preview</th>
              <th>Heading</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {slides.map((s, idx) => (
              <tr key={s.id}>
                <td>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleMove(idx, -1)}>↑</button>{' '}
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleMove(idx, 1)}>↓</button>
                </td>
                <td>
                  <img src={s.desktop_image_url} alt={s.heading} style={{ width: 90, height: 50, objectFit: 'cover', borderRadius: 4 }} />
                </td>
                <td>{s.heading}</td>
                <td>
                  <button
                    type="button"
                    className={`badge ${s.is_active !== false ? 'badge-success' : 'badge-failed'}`}
                    style={{ border: 'none', cursor: 'pointer' }}
                    onClick={() => handleToggle(s.id)}
                  >
                    {s.is_active !== false ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td style={{ display: 'flex', gap: '0.4rem' }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEdit(s)}>Edit</button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleSubmit} className="card form-grid">
        <h3 style={{ margin: 0 }}>{editingId ? 'Edit Slide' : 'Add New Slide'}</h3>
        <div className="features-grid">
          <div className="form-group">
            <label className="form-label">Heading *</label>
            <input
              className="form-control"
              required
              value={form.heading}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">CTA Label</label>
            <input
              className="form-control"
              value={form.cta_label}
              onChange={(e) => setForm({ ...form, cta_label: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">CTA URL</label>
            <input
              className="form-control"
              value={form.cta_url}
              onChange={(e) => setForm({ ...form, cta_url: e.target.value })}
            />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <ImageUploader
          label="Desktop Banner Image *"
          value={form.desktop_image_url}
          onChange={(url) => setForm({ ...form, desktop_image_url: url })}
        />
        <ImageUploader
          label="Mobile Banner Image (optional)"
          value={form.mobile_image_url}
          onChange={(url) => setForm({ ...form, mobile_image_url: url })}
        />
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update Slide' : 'Add Slide'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_SLIDE);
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
