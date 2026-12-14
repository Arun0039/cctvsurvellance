import React from 'react';
import { Link } from 'react-router-dom';

export default function SiteFooter({ settings }) {
  const socials = settings?.social_links || [];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 style={{ color: '#ffffff', marginTop: 0 }}>{settings?.brand_name}</h3>
            <p style={{ margin: 0 }}>{settings?.tagline}</p>
          </div>
          <div>
            <h4 style={{ color: '#ffffff', marginTop: 0 }}>Contact</h4>
            {settings?.footer_phone && <div>Phone: {settings.footer_phone}</div>}
            {settings?.footer_email && <div>Email: {settings.footer_email}</div>}
            {settings?.footer_address && <div>Address: {settings.footer_address}</div>}
          </div>
          <div>
            <h4 style={{ color: '#ffffff', marginTop: 0 }}>Connect</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {socials.map((s, idx) => (
                <a key={idx} href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
              <Link to="/admin" style={{ fontSize: '0.85rem', opacity: 0.75, marginTop: '0.5rem' }}>
                Admin Login
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{settings?.copyright_text}</span>
          {settings?.privacy_notice && <span>{settings.privacy_notice}</span>}
        </div>
      </div>
    </footer>
  );
}
