const maxBodyBytes = 16_384;
const allowedPlans = new Set(['Starter', 'Professional', 'Enterprise']);
const allowedTeamSizes = new Set(['1–10 employees', '11–50 employees', '51–200 employees', '200+ employees']);
const allowedSlots = new Set(['10:30 AM IST', '12:00 PM IST', '03:00 PM IST', '04:30 PM IST']);
const allowedInterests = new Set(['Full HRMS Walkthrough', 'Face Biometric Attendance', 'Payroll & Form 16', 'Multi-Tenant Enterprise Setup']);
const slotSeconds = new Map([['10:30 AM IST', 10 * 3600 + 30 * 60], ['12:00 PM IST', 12 * 3600], ['03:00 PM IST', 15 * 3600], ['04:30 PM IST', 16 * 3600 + 30 * 60]]);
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
  // Validate the complete string. Truncating malformed date input could turn
  // it into a different, valid calendar date.
  const preferredDate = typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
  const preferredTimeSlot = text(body.preferredTimeSlot, 40);
  const productInterest = text(body.productInterest, 80);
  const additionalRequirements = text(body.additionalRequirements, 500);
  const clock = getIstClock();
  if (fullName.length < 2 || companyName.length < 2 || !validEmail(workEmail)) throw Object.assign(new Error('Please provide a valid name, company, and work email.'), { status: 400 });
  if (!/^[+\d\s\-()]+$/.test(phoneNumber) || phoneNumber.replace(/\D/g, '').length < 7 || phoneNumber.replace(/\D/g, '').length > 15) throw Object.assign(new Error('Please provide a valid phone number.'), { status: 400 });
  if (!isRealCalendarDate(preferredDate) || preferredDate < clock.todayIso || !allowedSlots.has(preferredTimeSlot) || !allowedInterests.has(productInterest)) throw Object.assign(new Error('Please choose a valid future date, time, and product interest.'), { status: 400 });
  if (preferredDate === clock.todayIso && slotSeconds.get(preferredTimeSlot) <= clock.seconds) throw Object.assign(new Error('That time has passed in India. Please choose another slot or date.'), { status: 400 });
  return { fullName, companyName, workEmail, phoneNumber, preferredDate, preferredTimeSlot, productInterest, additionalRequirements, status: 'Pending Approval' };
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
