import React, { useEffect, useState } from 'react';
import {
  getDraftConfig,
  resetAllToDefaults,
  saveDraftConfig,
  setAdminPassword,
} from '../../services/siteStore';
import ImageUploader from '../../components/admin/ImageUploader';

export default function ContentSettings() {
  const [config, setConfig] = useState(null);
  const [highlightsText, setHighlightsText] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const cfg = getDraftConfig();
    setConfig(cfg);
    setHighlightsText((cfg.aboutUs?.highlights || []).join('\n'));
  }, []);

  if (!config) return <div>Loading...</div>;

  const { settings, aboutUs } = config;

  const updateSettings = (patch) =>
    setConfig((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));

  const updateAbout = (patch) =>
    setConfig((prev) => ({ ...prev, aboutUs: { ...prev.aboutUs, ...patch } }));

  const handleSave = (e) => {
    e.preventDefault();
    const updated = {
      ...config,
      aboutUs: {
        ...config.aboutUs,
        highlights: highlightsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      },
    };
    saveDraftConfig(updated);
    setConfig(updated);
    if (newPassword.trim()) {
      setAdminPassword(newPassword.trim());
      setNewPassword('');
    }
    setMsg('Draft settings & About Us saved! Click "Publish Changes" in the sidebar to go live.');
  };

  const handleReset = () => {
    const def = resetAllToDefaults();
    setConfig(def);
    setHighlightsText((def.aboutUs?.highlights || []).join('\n'));
    setMsg('Reset all content to defaults.');
  };

  return (
    <form onSubmit={handleSave} style={{ display: 'grid', gap: '1.5rem' }}>
      <div className="admin-topbar">
        <h1 style={{ margin: 0 }}>Branding, Theme &amp; About Us</h1>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
          Reset to Defaults
        </button>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="card form-grid">
        <h3 style={{ margin: 0 }}>About Us Section</h3>
        <div className="features-grid">
          <div className="form-group">
            <label className="form-label">Section Heading</label>
            <input
              className="form-control"
              value={aboutUs.title || ''}
              onChange={(e) => updateAbout({ title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Subtitle</label>
            <input
              className="form-control"
              value={aboutUs.subtitle || ''}
              onChange={(e) => updateAbout({ subtitle: e.target.value })}
            />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">About Us Content / Description</label>
          <textarea
            className="form-control"
            rows={4}
            value={aboutUs.description || ''}
            onChange={(e) => updateAbout({ description: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Key Highlights (one per line)</label>
          <textarea
            className="form-control"
            rows={3}
            value={highlightsText}
            onChange={(e) => setHighlightsText(e.target.value)}
          />
        </div>
        <ImageUploader
          label="About Us Image"
          value={aboutUs.image_url}
          onChange={(url) => updateAbout({ image_url: url })}
        />
      </div>

      <div className="card form-grid">
        <h3 style={{ margin: 0 }}>Header, Theme &amp; Footer</h3>
        <div className="features-grid">
          <div className="form-group">
            <label className="form-label">Brand Name</label>
            <input
              className="form-control"
              value={settings.brand_name}
              onChange={(e) => updateSettings({ brand_name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Tagline</label>
            <input
              className="form-control"
              value={settings.tagline}
              onChange={(e) => updateSettings({ tagline: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Primary Color</label>
            <input
              type="color"
              className="form-control"
              style={{ height: 42, padding: '0.2rem' }}
              value={settings.primary_color}
              onChange={(e) => updateSettings({ primary_color: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Accent Color</label>
            <input
              type="color"
              className="form-control"
              style={{ height: 42, padding: '0.2rem' }}
              value={settings.secondary_color}
              onChange={(e) => updateSettings({ secondary_color: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Header CTA Label</label>
            <input
              className="form-control"
              value={settings.header_cta_label}
              onChange={(e) => updateSettings({ header_cta_label: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Enquiry Form Heading</label>
            <input
              className="form-control"
              value={settings.form_heading}
              onChange={(e) => updateSettings({ form_heading: e.target.value })}
            />
          </div>
        </div>

        <ImageUploader
          label="Brand Logo"
          value={settings.logo_url}
          onChange={(url) => updateSettings({ logo_url: url })}
        />

        <div className="features-grid">
          <div className="form-group">
            <label className="form-label">Footer Phone</label>
            <input
              className="form-control"
              value={settings.footer_phone}
              onChange={(e) => updateSettings({ footer_phone: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Footer Email</label>
            <input
              className="form-control"
              value={settings.footer_email}
              onChange={(e) => updateSettings({ footer_email: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Footer Address</label>
            <input
              className="form-control"
              value={settings.footer_address}
              onChange={(e) => updateSettings({ footer_address: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Change Admin Password (optional)</label>
          <input
            type="password"
            className="form-control"
            placeholder="Leave blank to keep current password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
      </div>

      <div>
        <button type="submit" className="btn btn-primary">Save Draft Settings</button>
      </div>
    </form>
  );
}
