import { getEnquiries, getPublishedConfig, saveEnquiries } from './siteStore';

export async function sendRowToSpreadsheet(webhookUrl, payload) {
  if (!webhookUrl || !webhookUrl.trim()) {
    return { ok: false, skipped: true, error: 'No spreadsheet webhook URL configured in Admin.' };
  }

  try {
    // Google Apps Script Web Apps accept text/plain POST without CORS preflight issues
    const res = await fetch(webhookUrl.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return { ok: false, error: `Spreadsheet endpoint returned HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message || 'Network error sending to spreadsheet.' };
  }
}

export async function submitEnquiryFrontend(responses) {
  const config = getPublishedConfig();
  const webhookUrl = config.spreadsheet?.webhookUrl || '';
  const submissionId = `ENQ-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const rowPayload = {
    submission_id: submissionId,
    submitted_at: submittedAt,
    sheet_name: config.spreadsheet?.sheetName || 'Enquiries',
    ...responses,
  };

  let syncStatus = 'pending';
  let syncError = '';

  if (webhookUrl.trim()) {
    const result = await sendRowToSpreadsheet(webhookUrl, rowPayload);
    if (result.ok) {
      syncStatus = 'synced';
    } else {
      syncStatus = 'failed';
      syncError = result.error || 'Sync failed';
    }
  } else {
    syncStatus = 'local_only';
  }

  const record = {
    id: submissionId,
    submission_id: submissionId,
    submitted_at: submittedAt,
    responses,
    sync_status: syncStatus,
    sync_error: syncError,
  };

  const existing = getEnquiries();
  saveEnquiries([record, ...existing]);

  return {
    submission_id: submissionId,
    message:
      config.settings?.form_success_message ||
      'Thank you! Your enquiry has been submitted.',
    sync_status: syncStatus,
  };
}

export async function retryEnquirySpreadsheetSync(submissionId) {
  const config = getPublishedConfig();
  const webhookUrl = config.spreadsheet?.webhookUrl || '';
  const list = getEnquiries();
  const target = list.find((e) => e.submission_id === submissionId);
  if (!target) return null;

  const result = await sendRowToSpreadsheet(webhookUrl, {
    submission_id: target.submission_id,
    submitted_at: target.submitted_at,
    sheet_name: config.spreadsheet?.sheetName || 'Enquiries',
    ...target.responses,
  });

  const updated = list.map((e) =>
    e.submission_id === submissionId
      ? {
          ...e,
          sync_status: result.ok ? 'synced' : 'failed',
          sync_error: result.ok ? '' : result.error,
        }
      : e
  );
  saveEnquiries(updated);
  return result;
}
