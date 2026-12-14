import React, { useState } from 'react';
import { submitEnquiryFrontend } from '../../services/spreadsheetService';

export default function DynamicEnquiryForm({ settings, fields = [] }) {
  const activeFields = fields.filter((f) => f.is_active !== false);
  const [values, setValues] = useState({});
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submissionId, setSubmissionId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (key, val) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateClient = () => {
    const errs = {};
    for (const f of activeFields) {
      const val = values[f.field_key];
      if (f.field_type === 'checkbox') {
        if (f.is_required && !val) {
          errs[f.field_key] = `${f.label} is required.`;
        }
        continue;
      }
      const str = val ? String(val).trim() : '';
      if (f.is_required && !str) {
        errs[f.field_key] = `${f.label} is required.`;
      } else if (str && f.field_type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(str)) {
        errs[f.field_key] = 'Please enter a valid email address.';
      }
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot) return;

    setFormError('');
    setSuccessMsg('');

    const clientErrs = validateClient();
    if (Object.keys(clientErrs).length > 0) {
      setFieldErrors(clientErrs);
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiryFrontend(values);
      setSuccessMsg(res.message);
      setSubmissionId(res.submission_id);
      setValues({});
      setFieldErrors({});
    } catch (err) {
      setFormError(err.message || 'Failed to submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enquiry-form" className="page-section alt">
      <div className="container enquiry-wrapper">
        <div className="section-header">
          <h2>{settings?.form_heading || 'Request a Quote'}</h2>
          {settings?.form_subheading && <p>{settings.form_subheading}</p>}
        </div>

        <div className="card">
          {successMsg && (
            <div className="alert alert-success" role="status">
              <strong>{successMsg}</strong>
              {submissionId && (
                <div style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
                  Reference ID: <code>{submissionId}</code>
                </div>
              )}
            </div>
          )}

          {formError && (
            <div className="alert alert-error" role="alert">
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-grid" noValidate>
            <input
              type="text"
              name="website_url"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            {activeFields.map((field) => {
              const val = values[field.field_key] ?? '';
              const err = fieldErrors[field.field_key];

              return (
                <div key={field.field_key} className="form-group">
                  {field.field_type !== 'checkbox' && (
                    <label className="form-label" htmlFor={`field-${field.field_key}`}>
                      {field.label}
                      {field.is_required && <span style={{ color: '#dc2626' }}> *</span>}
                    </label>
                  )}

                  {field.field_type === 'textarea' ? (
                    <textarea
                      id={`field-${field.field_key}`}
                      className="form-control"
                      rows={4}
                      placeholder={field.placeholder || ''}
                      value={val}
                      onChange={(e) => handleChange(field.field_key, e.target.value)}
                    />
                  ) : field.field_type === 'select' ? (
                    <select
                      id={`field-${field.field_key}`}
                      className="form-control"
                      value={val}
                      onChange={(e) => handleChange(field.field_key, e.target.value)}
                    >
                      <option value="">{field.placeholder || 'Select an option'}</option>
                      {(field.options || []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : field.field_type === 'checkbox' ? (
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={Boolean(val)}
                        onChange={(e) => handleChange(field.field_key, e.target.checked)}
                      />
                      <span>
                        {field.label}
                        {field.is_required && <span style={{ color: '#dc2626' }}> *</span>}
                      </span>
                    </label>
                  ) : (
                    <input
                      id={`field-${field.field_key}`}
                      type={field.field_type === 'phone' ? 'tel' : field.field_type}
                      className="form-control"
                      placeholder={field.placeholder || ''}
                      value={val}
                      onChange={(e) => handleChange(field.field_key, e.target.value)}
                    />
                  )}

                  {field.help_text && <span className="help-text">{field.help_text}</span>}
                  {err && <span className="field-error">{err}</span>}
                </div>
              );
            })}

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
