import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export interface DemoRequestPayload {
  fullName: string;
  workEmail: string;
  phoneNumber: string;
  companyName: string;
  designation: string;
  employeeCount: string;
  country: string;
}

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitRequest: (payload: DemoRequestPayload) => Promise<void>;
}

const fields: Array<{ key: keyof DemoRequestPayload; label: string; type?: string; placeholder: string }> = [
  { key: 'fullName', label: 'Full Name', placeholder: 'Your name' },
  { key: 'workEmail', label: 'Work Email', type: 'email', placeholder: 'you@company.com' },
  { key: 'phoneNumber', label: 'Mobile Number', type: 'tel', placeholder: '+91 98765 43210' },
  { key: 'companyName', label: 'Company Name', placeholder: 'Your company' },
  { key: 'designation', label: 'Designation', placeholder: 'Your role' },
];

const initial: DemoRequestPayload = { fullName: '', workEmail: '', phoneNumber: '', companyName: '', designation: '', employeeCount: '', country: '' };
const inputClass = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white';

export function DemoModal({ open, onClose, onSubmitRequest }: DemoModalProps) {
  const [values, setValues] = useState(initial);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) { setValues(initial); setError(''); setSubmitting(false); setSubmitted(false); }
  }, [open]);

  const update = (key: keyof DemoRequestPayload, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    const email = values.workEmail.trim();
    const phoneDigits = values.phoneNumber.replace(/\D/g, '');
    if (Object.values(values).some((value) => !value.trim())) return setError('Please complete all fields.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setError('Please enter a valid work email.');
    if (!/^[+\d\s\-()]+$/.test(values.phoneNumber) || phoneDigits.length < 7 || phoneDigits.length > 15) return setError('Please enter a valid mobile number.');
    setSubmitting(true);
    try { await onSubmitRequest({ ...values, workEmail: email }); setSubmitted(true); }
    catch (submitError) { setError(submitError instanceof Error ? submitError.message : 'Unable to submit your request.'); }
    finally { setSubmitting(false); }
  };

  return <Modal open={open} onClose={onClose} title={submitted ? 'Request received' : 'Request a Demo'}>
    {submitted ? <div className="py-5 text-center">
      <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">Your demo request is pending review. We’ll email you after the Super Admin reviews it. Demo access is provided only after company registration is verified and approved.</p>
      <Button className="mt-6" onClick={onClose}>Done</Button>
    </div> : <form onSubmit={submit} className="space-y-4">
      <p className="text-sm text-slate-600 dark:text-slate-300">Share your details to request a Technomold HRMS demo.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((field) => <label key={field.key} className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          {field.label} *<input className={`${inputClass} mt-1.5`} type={field.type || 'text'} value={values[field.key]} maxLength={field.key === 'workEmail' ? 254 : 160} autoComplete={field.key === 'fullName' ? 'name' : field.key === 'workEmail' ? 'email' : field.key === 'phoneNumber' ? 'tel' : 'organization'} disabled={submitting} onChange={(event) => update(field.key, event.target.value)} />
        </label>)}
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Employee Count *<select className={`${inputClass} mt-1.5`} value={values.employeeCount} disabled={submitting} onChange={(event) => update('employeeCount', event.target.value)}><option value="">Select range</option><option>1–10</option><option>11–50</option><option>51–200</option><option>201–500</option><option>501+</option></select></label>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Country *<input className={`${inputClass} mt-1.5`} value={values.country} maxLength={80} autoComplete="country-name" disabled={submitting} onChange={(event) => update('country', event.target.value)} placeholder="Country" /></label>
      </div>
      {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">{error}</p>}
      <Button type="submit" fullWidth size="lg" disabled={submitting}>{submitting ? <><Loader2 className="h-4 w-4 animate-spin" />Submitting Request...</> : 'Request Demo Approval'}</Button>
      <p className="text-center text-[11px] text-slate-400">Your request is reviewed by the platform team. Approval does not provide demo access.</p>
    </form>}
  </Modal>;
}
