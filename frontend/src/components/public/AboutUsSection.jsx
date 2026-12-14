import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function AboutUsSection({ aboutUs }) {
  if (!aboutUs) return null;
  const { title, subtitle, description, image_url, highlights = [] } = aboutUs;

  return (
    <section id="about-us" className="page-section alt">
      <div className="container">
        <div className="split-grid">
          <div>
            {subtitle && (
              <p style={{ color: 'var(--secondary-color)', fontWeight: 600, marginBottom: '0.4rem' }}>
                {subtitle}
              </p>
            )}
            <h2 style={{ fontSize: '2rem', margin: '0 0 1rem', color: 'var(--primary-color)' }}>
              {title || 'About Us'}
            </h2>
            {description && (
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem', whiteSpace: 'pre-line' }}>
                {description}
              </p>
            )}
            {highlights.length > 0 && (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.6rem' }}>
                {highlights.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <CheckCircle2 size={18} color="var(--secondary-color)" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {image_url && (
            <img
              src={image_url}
              alt={title || 'About Us'}
              className="split-image"
            />
          )}
        </div>
      </div>
    </section>
  );
}
