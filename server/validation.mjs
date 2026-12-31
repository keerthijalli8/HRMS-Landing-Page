const maxBodyBytes = 16_384;
const allowedPlans = new Set(['Starter', 'Professional', 'Enterprise']);
const allowedTeamSizes = new Set(['1–10 employees', '11–50 employees', '51–200 employees', '200+ employees']);
const allowedEmployeeCounts = new Set(['1–10', '11–50', '51–200', '201–500', '501+']);
const text = (value, max = 200) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

function getIstClock() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return {
    todayIso: `${values.year}-${values.month}-${values.day}`,
    seconds: Number(values.hour) * 3600 + Number(values.minute) * 60 + Number(values.second),
  };
}

const isRealCalendarDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
};

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBodyBytes) throw Object.assign(new Error('Request is too large.'), { status: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw Object.assign(new Error('A valid JSON body is required.'), { status: 400 }); }
}

function validateDemo(body) {
  const fullName = text(body.fullName, 120);
  const companyName = text(body.companyName, 160);
  const workEmail = text(body.workEmail, 254).toLowerCase();
  const phoneNumber = text(body.phoneNumber, 40);
  const designation = text(body.designation, 120);
  const employeeCount = text(body.employeeCount, 20);
  const country = text(body.country, 80);
  if (fullName.length < 2 || companyName.length < 2 || !validEmail(workEmail)) throw Object.assign(new Error('Please provide a valid name, company, and work email.'), { status: 400 });
  if (!/^[+\d\s\-()]+$/.test(phoneNumber) || phoneNumber.replace(/\D/g, '').length < 7 || phoneNumber.replace(/\D/g, '').length > 15) throw Object.assign(new Error('Please provide a valid phone number.'), { status: 400 });
  if (designation.length < 2 || !allowedEmployeeCounts.has(employeeCount) || country.length < 2) throw Object.assign(new Error('Please provide a valid designation, employee count, and country.'), { status: 400 });
  return { fullName, companyName, workEmail, phoneNumber, designation, employeeCount, country, status: 'PENDING' };
}

function validateTrial(body) {
  const fullName = text(body.fullName, 120);
  const companyName = text(body.companyName, 160);
  const workEmail = text(body.workEmail, 254).toLowerCase();
  const teamSize = text(body.teamSize, 40);
  const plan = text(body.plan, 40);
  if (fullName.length < 2 || companyName.length < 2 || !validEmail(workEmail)) throw Object.assign(new Error('Please provide a valid name, company, and work email.'), { status: 400 });
  if (!allowedTeamSizes.has(teamSize) || !allowedPlans.has(plan)) throw Object.assign(new Error('Please choose a valid team size and plan.'), { status: 400 });
  return { fullName, companyName, workEmail, teamSize, plan, status: 'Pending Setup' };
}

export { readBody, validateDemo, validateTrial };
