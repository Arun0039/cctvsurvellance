import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getDraftConfig, getPublishedConfig } from '../../services/siteStore';
import SiteHeader from '../../components/public/SiteHeader';
import BannerCarousel from '../../components/public/BannerCarousel';
import AboutUsSection from '../../components/public/AboutUsSection';
import CompletedProjectsSection from '../../components/public/CompletedProjectsSection';
import DynamicEnquiryForm from '../../components/public/DynamicEnquiryForm';
import SiteFooter from '../../components/public/SiteFooter';

export default function LandingPage() {
  const [searchParams] = useSearchParams();
  const isDraftPreview = searchParams.get('preview') === 'draft';
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    const data = isDraftPreview ? getDraftConfig() : getPublishedConfig();
    setPageData(data);
    if (data?.settings) {
      document.title = data.settings.brand_name || 'Enquiry Website';
      const root = document.documentElement;
      if (data.settings.primary_color) {
        root.style.setProperty('--primary-color', data.settings.primary_color);
      }
      if (data.settings.secondary_color) {
        root.style.setProperty('--secondary-color', data.settings.secondary_color);
      }
      if (data.settings.font_family) {
        root.style.setProperty('--font-family', `'${data.settings.font_family}', system-ui, sans-serif`);
      }
    }
  }, [isDraftPreview]);

  if (!pageData) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#475569' }}>
        Loading site...
      </div>
    );
  }

  const { settings = {}, banners = [], aboutUs, projects = [], formFields = [] } = pageData;
  const activeBanners = banners.filter((b) => b.is_active !== false);

  return (
    <div id="top">
      {isDraftPreview && (
        <div
          style={{
            background: '#fef08a',
            color: '#854d0e',
            textAlign: 'center',
            padding: '0.5rem 1rem',
            fontWeight: 600,
            fontSize: '0.9rem',
          }}
        >
          DRAFT PREVIEW MODE — Click &quot;Publish Changes&quot; in Admin to update the live site.
        </div>
      )}
      <SiteHeader settings={settings} />
      <main>
        <BannerCarousel
          slides={activeBanners}
          autoplay={settings.carousel_autoplay ?? true}
          intervalMs={settings.carousel_interval_ms ?? 5000}
        />
        <AboutUsSection aboutUs={aboutUs} />
        <CompletedProjectsSection projects={projects} />
        <DynamicEnquiryForm settings={settings} fields={formFields} />
      </main>
      <SiteFooter settings={settings} />
    </div>
  );
}
