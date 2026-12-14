import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function SiteHeader({ settings }) {
  const navLinks = settings?.nav_links || [];

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a href="#top" className="brand-wrap">
          {settings?.logo_url ? (
            <img src={settings.logo_url} alt={settings.brand_name} className="brand-logo" />
          ) : (
            <ShieldCheck size={28} color="var(--secondary-color)" />
          )}
          <span>{settings?.brand_name || 'Enquiry Site'}</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map((link, idx) => (
            <a key={idx} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {settings?.header_cta_label && (
            <a href={settings.header_cta_target || '#enquiry-form'} className="btn btn-primary">
              {settings.header_cta_label}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
