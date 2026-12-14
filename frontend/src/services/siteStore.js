const DRAFT_KEY = 'cctv_site_draft_v1';
const PUBLISHED_KEY = 'cctv_site_published_v1';
const ENQUIRIES_KEY = 'cctv_enquiries_v1';
const ADMIN_PASS_KEY = 'cctv_admin_password_v1';
const ADMIN_SESSION_KEY = 'cctv_admin_session_v1';

export const DEFAULT_SITE_CONFIG = {
  settings: {
    brand_name: 'SentinelView CCTV',
    tagline: 'Smart Surveillance & 24/7 Property Protection',
    logo_url: '',
    primary_color: '#0f172a',
    secondary_color: '#2563eb',
    font_family: 'Inter',
    header_cta_label: 'Request a Quote',
    header_cta_target: '#enquiry-form',
    nav_links: [
      { label: 'About Us', href: '#about-us' },
      { label: 'Completed Projects', href: '#completed-projects' },
      { label: 'Enquire', href: '#enquiry-form' },
    ],
    carousel_autoplay: true,
    carousel_interval_ms: 5000,
    form_heading: 'Request a Free Site Survey & Quote',
    form_subheading:
      'Share your property details below and our certified security engineers will get back to you within 24 hours.',
    form_success_message:
      'Thank you! Your enquiry has been submitted and recorded.',
    footer_phone: '+1 (555) 234-5678',
    footer_email: 'sales@sentinelview.example.com',
    footer_address: '120 Security Plaza, Suite 400',
    social_links: [
      { label: 'LinkedIn', url: 'https://linkedin.com' },
      { label: 'Instagram', url: 'https://instagram.com' },
    ],
    copyright_text: '© 2026 SentinelView CCTV. All rights reserved.',
    privacy_notice: 'Your contact details are used solely to respond to your enquiry.',
  },
  banners: [
    {
      id: 1,
      heading: '4K AI-Powered CCTV Surveillance',
      description:
        'Crystal-clear night vision, smart motion alerts, and remote mobile viewing for homes and businesses.',
      desktop_image_url:
        'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1600&q=80',
      mobile_image_url: '',
      cta_label: 'Get a Free Quote',
      cta_url: '#enquiry-form',
      is_active: true,
    },
    {
      id: 2,
      heading: 'Commercial & Warehouse Monitoring',
      description:
        'Scalable multi-camera NVR networks with cloud backup, access control, and 24/7 support.',
      desktop_image_url:
        'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1600&q=80',
      mobile_image_url: '',
      cta_label: 'View Completed Projects',
      cta_url: '#completed-projects',
      is_active: true,
    },
  ],
  aboutUs: {
    title: 'About Us',
    subtitle: 'Certified Security & Surveillance Specialists',
    description:
      'With over a decade of field experience, SentinelView CCTV designs, installs, and maintains high-reliability camera networks for homes, retail stores, offices, and industrial warehouses. Every site receives a custom blind-spot audit, clean concealed cabling, and full mobile app setup.',
    image_url:
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Same-week clean installation with concealed cabling',
      '4K Ultra-HD color night vision & AI human/vehicle alerts',
      '3-year hardware and workmanship warranty',
    ],
  },
  projects: [
    {
      id: 1,
      title: 'Apex Logistics Warehouse — 32-Camera IP Grid',
      category: 'Industrial',
      location: 'North Industrial Park',
      image_url:
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
      description:
        'Deployed 32 weatherproof 4K PoE dome and bullet cameras with license-plate recognition at loading bays and 60-day redundant NVR storage.',
      is_enabled: true,
    },
    {
      id: 2,
      title: 'Greenwood Villa Community — Perimeter Security',
      category: 'Residential',
      location: 'Oakridge Heights',
      image_url:
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80',
      description:
        'Installed smart perimeter PTZ cameras, gate intercoms, and mobile alert dashboards for 45 luxury residences.',
      is_enabled: true,
    },
    {
      id: 3,
      title: 'Metro Retail Flagship — POS & Floor Coverage',
      category: 'Commercial',
      location: 'Downtown Avenue',
      image_url:
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
      description:
        'Zero-blind-spot indoor wide-angle coverage integrated with point-of-sale counters and remote multi-branch viewing.',
      is_enabled: true,
    },
  ],
  formFields: [
    {
      id: 1,
      field_key: 'full_name',
      field_type: 'text',
      label: 'Full Name',
      placeholder: 'Enter your full name',
      help_text: '',
      is_required: true,
      is_active: true,
      options: [],
    },
    {
      id: 2,
      field_key: 'email',
      field_type: 'email',
      label: 'Email Address',
      placeholder: 'you@company.com',
      help_text: '',
      is_required: true,
      is_active: true,
      options: [],
    },
    {
      id: 3,
      field_key: 'phone',
      field_type: 'phone',
      label: 'Phone Number',
      placeholder: '+1 555 000 0000',
      help_text: '',
      is_required: true,
      is_active: true,
      options: [],
    },
    {
      id: 4,
      field_key: 'property_type',
      field_type: 'select',
      label: 'Property Type',
      placeholder: 'Select property type',
      help_text: '',
      is_required: true,
      is_active: true,
      options: ['Residential Home', 'Retail Store', 'Office', 'Warehouse / Factory', 'Apartment Complex'],
    },
    {
      id: 5,
      field_key: 'message',
      field_type: 'textarea',
      label: 'Project Details',
      placeholder: 'Number of cameras needed, site location, or special requirements...',
      help_text: 'Share any specific entry points or monitoring goals.',
      is_required: false,
      is_active: true,
      options: [],
    },
  ],
  spreadsheet: {
    webhookUrl: '',
    sheetName: 'Enquiries',
    lastTestedAt: null,
  },
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getDraftConfig() {
  const draft = readJson(DRAFT_KEY, null);
  if (draft) return draft;
  const clone = structuredClone(DEFAULT_SITE_CONFIG);
  writeJson(DRAFT_KEY, clone);
  return clone;
}

export function saveDraftConfig(config) {
  writeJson(DRAFT_KEY, config);
  return config;
}

export function getPublishedConfig() {
  const pub = readJson(PUBLISHED_KEY, null);
  if (pub) return pub;
  const draft = getDraftConfig();
  writeJson(PUBLISHED_KEY, draft);
  return draft;
}

export function publishDraftConfig() {
  const draft = getDraftConfig();
  writeJson(PUBLISHED_KEY, draft);
  return draft;
}

export function resetAllToDefaults() {
  const clone = structuredClone(DEFAULT_SITE_CONFIG);
  writeJson(DRAFT_KEY, clone);
  writeJson(PUBLISHED_KEY, clone);
  return clone;
}

export function getEnquiries() {
  return readJson(ENQUIRIES_KEY, []);
}

export function saveEnquiries(list) {
  writeJson(ENQUIRIES_KEY, list);
  return list;
}

export function getAdminPassword() {
  return localStorage.getItem(ADMIN_PASS_KEY) || 'ChangeMe123!';
}

export function setAdminPassword(newPass) {
  localStorage.setItem(ADMIN_PASS_KEY, newPass);
}

export function isAdminAuthenticated() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
}

export function loginAdminLocal(password) {
  if (password === getAdminPassword()) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    return true;
  }
  return false;
}

export function logoutAdminLocal() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
