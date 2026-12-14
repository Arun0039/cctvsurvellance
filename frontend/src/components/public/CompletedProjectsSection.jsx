import React from 'react';
import { MapPin } from 'lucide-react';

export default function CompletedProjectsSection({ projects = [] }) {
  const visible = projects.filter((p) => p.is_enabled !== false);
  if (!visible.length) return null;

  return (
    <section id="completed-projects" className="page-section">
      <div className="container">
        <div className="section-header">
          <h2>Completed Projects</h2>
          <p>Recent installations and surveillance deployments across residential, commercial, and industrial sites.</p>
        </div>

        <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))' }}>
          {visible.map((project) => (
            <article
              key={project.id}
              className="card"
              style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              {project.image_url && (
                <img
                  src={project.image_url}
                  alt={project.title}
                  style={{ width: '100%', height: 210, objectFit: 'cover' }}
                />
              )}
              <div style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {project.category && (
                    <span
                      style={{
                        background: '#eff6ff',
                        color: 'var(--secondary-color)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '0.2rem 0.6rem',
                        borderRadius: '999px',
                      }}
                    >
                      {project.category}
                    </span>
                  )}
                  {project.location && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <MapPin size={14} /> {project.location}
                    </span>
                  )}
                </div>

                <h3 style={{ margin: '0.25rem 0 0', fontSize: '1.1rem', color: 'var(--primary-color)' }}>
                  {project.title}
                </h3>
                {project.description && (
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem', whiteSpace: 'pre-line' }}>
                    {project.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
