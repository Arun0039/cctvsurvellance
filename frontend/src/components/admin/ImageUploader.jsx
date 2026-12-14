import React, { useState } from 'react';
import { fileToCompressedDataUrl } from '../../utils/imageHelper';

export default function ImageUploader({ label, value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      onChange(dataUrl);
    } catch (err) {
      setError(err.message || 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <input
          type="text"
          className="form-control"
          placeholder="https://... or upload an image"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
        />
        <label className="btn btn-secondary btn-sm" style={{ whiteSpace: 'nowrap', cursor: 'pointer' }}>
          {uploading ? 'Processing...' : 'Upload Image'}
          <input type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
        </label>
      </div>
      {error && <span className="field-error">{error}</span>}
      {value && (
        <img
          src={value}
          alt="Preview"
          style={{ maxHeight: 110, borderRadius: '0.375rem', marginTop: '0.25rem', objectFit: 'cover' }}
        />
      )}
    </div>
  );
}
