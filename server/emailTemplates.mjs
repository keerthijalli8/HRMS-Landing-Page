const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const safeLine = (value) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
const brandStart = '<!doctype html><html><body style="margin:0;background:#f3f5f9;font-family:Arial,sans-serif;color:#172033"><div style="max-width:600px;margin:24px auto;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden"><header style="background:#123b68;color:#fff;padding:22px 28px;font-size:18px;font-weight:700">Technomold HRMS</header><main style="padding:28px">';
const brandEnd = '<p style="color:#64748b;font-size:13px;margin-top:28px">Technomold HRMS</p></main></div></body></html>';
const row = (label, value) => `<tr><th align="left" style="padding:8px 12px 8px 0;color:#64748b;font-size:13px">${label}</th><td style="padding:8px 0;color:#172033">${escapeHtml(value)}</td></tr>`;
const detailsTable = (rows) => `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-top:1px solid #e2e8f0;margin-top:20px">${rows.join('')}</table>`;

export function renderRequestNotifications(record, leadNotifyEmail = '') {
  const customerName = safeLine(record.fullName);
  const company = safeLine(record.companyName);
  const greeting = `Hello ${customerName},`;
  const typeLabel = record.type === 'demo' ? 'demo' : 'trial';
  const subject = record.type === 'demo' ? 'We received your demo request' : 'We received your trial request';
  const commonText = `${greeting}\n\nWe received your ${typeLabel} request for ${company}. Its current status is ${safeLine(record.status)}. Our team will follow up with the next steps.`;
  let customerText = commonText;
  let customerDetails;
  if (record.type === 'demo') {
    customerDetails = [
      row('Company', company), row('Designation', record.designation), row('Employee count', record.employeeCount),
      row('Country', record.country), row('Status', record.status),
    ];
  } else {
    customerText += `\nTeam size: ${safeLine(record.teamSize)}\nPreferred plan: ${safeLine(record.plan)}`;
    customerDetails = [row('Company', company), row('Team size', record.teamSize), row('Plan', record.plan), row('Status', record.status)];
  }
  const customerHtml = `${brandStart}<h1 style="font-size:23px;margin:0 0 14px">${subject}</h1><p>${escapeHtml(greeting)}</p><p>We received your ${typeLabel} request for <strong>${escapeHtml(company)}</strong>. Our team will follow up with the next steps.</p>${detailsTable(customerDetails)}${brandEnd}`;
  const messages = [{
    kind: 'customer_confirmation', recipient: record.workEmail, subject,
    body: `${customerText}\n\nTechnomold HRMS`, html: customerHtml,
  }];

  if (leadNotifyEmail) {
    const internalSubject = `New ${typeLabel} request: ${company}`.replace(/[\r\n]+/g, ' ').slice(0, 180);
    const fields = record.type === 'demo'
      ? [row('Phone', record.phoneNumber), row('Designation', record.designation), row('Employee count', record.employeeCount), row('Country', record.country)]
      : [row('Team size', record.teamSize), row('Plan', record.plan)];
    const textFields = record.type === 'demo'
      ? `Phone: ${safeLine(record.phoneNumber)}\nDesignation: ${safeLine(record.designation)}\nEmployee count: ${safeLine(record.employeeCount)}\nCountry: ${safeLine(record.country)}`
      : `Team size: ${safeLine(record.teamSize)}\nPlan: ${safeLine(record.plan)}`;
    messages.push({
      kind: 'internal_alert', recipient: leadNotifyEmail, subject: internalSubject,
      body: `New ${typeLabel} request\nName: ${customerName}\nCompany: ${company}\nEmail: ${safeLine(record.workEmail)}\n${textFields}\nStatus: ${safeLine(record.status)}`,
      html: `${brandStart}<h1 style="font-size:23px;margin:0 0 14px">New ${typeLabel} request</h1>${detailsTable([row('Name', customerName), row('Company', company), row('Email', record.workEmail), ...fields, row('Status', record.status)])}${brandEnd}`,
    });
  }

  return messages;
}

export { escapeHtml };
