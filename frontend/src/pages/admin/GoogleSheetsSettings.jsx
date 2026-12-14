import React, { useEffect, useState } from 'react';
import { getDraftConfig, publishDraftConfig, saveDraftConfig } from '../../services/siteStore';
import { sendRowToSpreadsheet } from '../../services/spreadsheetService';

const APPS_SCRIPT_CODE = `function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(data.sheet_name || "Enquiries") || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Submission ID", "Submitted At", "Full Name", "Email", "Phone", "Property Type", "Message", "All Data"]);
  }
  sheet.appendRow([
    data.submission_id || "",
    data.submitted_at || new Date().toISOString(),
    data.full_name || "",
    data.email || "",
    data.phone || "",
    data.property_type || "",
    data.message || "",
    JSON.stringify(data)
  ]);
  return ContentService.createTextOutput(JSON.stringify({ status: "ok" })).setMimeType(ContentService.MimeType.JSON);
}`;

export default function GoogleSheetsSettings() {
  const [webhookUrl, setWebhookUrl] = useState('');
  const [sheetName, setSheetName] = useState('Enquiries');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    const cfg = getDraftConfig();
    setWebhookUrl(cfg.spreadsheet?.webhookUrl || '');
    setSheetName(cfg.spreadsheet?.sheetName || 'Enquiries');
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    setErr('');
    const cfg = getDraftConfig();
    saveDraftConfig({
      ...cfg,
      spreadsheet: {
        ...cfg.spreadsheet,
        webhookUrl: webhookUrl.trim(),
        sheetName: sheetName.trim() || 'Enquiries',
      },
    });
    publishDraftConfig();
    setMsg('Spreadsheet configuration saved & published! New enquiries will be sent to this spreadsheet.');
  };

  const handleTest = async () => {
    setErr('');
    setMsg('');
    if (!webhookUrl.trim()) {
      setErr('Please enter your Google Apps Script Web App URL or Webhook URL first.');
      return;
    }
    setTesting(true);
    const res = await sendRowToSpreadsheet(webhookUrl, {
      submission_id: 'TEST-CONNECTION',
      submitted_at: new Date().toISOString(),
      sheet_name: sheetName || 'Enquiries',
      full_name: 'Test Connection',
      email: 'test@example.com',
      phone: '+1 555 000 0000',
      property_type: 'Test',
      message: 'Connection test from Admin Console',
    });
    setTesting(false);
    if (res.ok) {
      setMsg('Test row sent successfully! Check your Google Spreadsheet.');
    } else {
      setErr(res.error || 'Failed to reach spreadsheet endpoint.');
    }
  };

  const copyScript = () => {
    navigator.clipboard?.writeText(APPS_SCRIPT_CODE);
    setMsg('Google Apps Script code copied to clipboard!');
  };

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <h1 style={{ margin: 0 }}>Spreadsheet Integration Setup</h1>
      {msg && <div className="alert alert-success">{msg}</div>}
      {err && <div className="alert alert-error">{err}</div>}

      <form onSubmit={handleSave} className="card form-grid">
        <h3 style={{ margin: 0 }}>Connect Your Google Spreadsheet (Zero-Backend)</h3>
        <p style={{ margin: 0, color: '#475569', fontSize: '0.92rem' }}>
          Paste your Google Apps Script Web App URL (or SheetDB / Webhook URL) below. Every enquiry submitted on the public page will be saved directly to your spreadsheet.
        </p>

        <div className="form-group">
          <label className="form-label">Google Apps Script Web App URL / Webhook URL</label>
          <input
            type="url"
            className="form-control"
            placeholder="https://script.google.com/macros/s/.../exec"
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
          />
        </div>

        <div className="form-group" style={{ maxWidth: 320 }}>
          <label className="form-label">Worksheet / Tab Name</label>
          <input
            className="form-control"
            value={sheetName}
            onChange={(e) => setSheetName(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-primary">Save &amp; Publish Spreadsheet Config</button>
          <button type="button" className="btn btn-secondary" onClick={handleTest} disabled={testing}>
            {testing ? 'Sending Test...' : 'Send Test Row'}
          </button>
        </div>
      </form>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <h3 style={{ margin: 0 }}>How to Connect Google Sheets in 2 Minutes</h3>
          <button type="button" className="btn btn-secondary btn-sm" onClick={copyScript}>
            Copy Apps Script
          </button>
        </div>
        <ol style={{ color: '#475569', paddingLeft: '1.25rem', marginTop: 0 }}>
          <li>Open your Google Sheet → click <strong>Extensions → Apps Script</strong>.</li>
          <li>Paste the script below and click <strong>Save</strong>.</li>
          <li>Click <strong>Deploy → New deployment</strong> → select <strong>Web app</strong> → set &quot;Who has access&quot; to <strong>Anyone</strong> → Deploy.</li>
          <li>Copy the Web App URL and paste it in the field above.</li>
        </ol>
        <pre style={{ background: '#0f172a', color: '#e2e8f0', padding: '1rem', borderRadius: '0.5rem', overflowX: 'auto', fontSize: '0.82rem' }}>
          {APPS_SCRIPT_CODE}
        </pre>
      </div>
    </div>
  );
}
