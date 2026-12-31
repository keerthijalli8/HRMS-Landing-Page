import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';
import type { DemoRequestPayload } from './DemoModal';
import { ENV, getLoginUrl } from '../../config/env';
import { submitDemoRequest } from '../../services/api';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export type AuthEntryMode = 'sign-in' | 'sign-up';

interface AuthEntryModalProps {
  open: boolean;
  initialMode: AuthEntryMode;
  onClose: () => void;
}

const EMPTY_SIGNUP: DemoRequestPayload = {
  fullName: '', workEmail: '', phoneNumber: '', companyName: '', designation: '', employeeCount: '', country: '',
};
const inputClass = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AuthEntryModal({ open, initialMode, onClose }: AuthEntryModalProps) {
  const [mode, setMode] = useState<AuthEntryMode>(initialMode);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [signUp, setSignUp] = useState(EMPTY_SIGNUP);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [requestStatus, setRequestStatus] = useState('');

  useEffect(() => {
    if (!open) {
      setPassword('');
      setShowPassword(false);
      return;
    }
    setMode(initialMode);
    setIdentifier('');
    setPassword('');
    setShowPassword(false);
    setSignUp(EMPTY_SIGNUP);
    setError('');
    setIsLoading(false);
    setRequestStatus('');
  }, [open, initialMode]);

  const updateSignUp = (key: keyof DemoRequestPayload, value: string) =>
    setSignUp((current) => ({ ...current, [key]: value }));

  const continueToHrms = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (!identifier.trim()) return setError('Enter your work email or username.');
    if (identifier.includes('@') && !emailPattern.test(identifier.trim())) return setError('Enter a valid work email address.');
    if (!password) return setError('Enter your password.');
    const loginUrl = getLoginUrl();
    if (!loginUrl) {
      setPassword('');
      return setError(`HRMS sign-in is not configured or the address is invalid. Your password was not sent. Contact ${ENV.supportEmail} for help.`);
    }
    setPassword('');
    setIsLoading(true);
    setRequestStatus('Opening the existing HRMS sign-in page. Enter your credentials there; this landing page does not send them.');
    window.location.assign(loginUrl);
  };

  const submitSignUp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setRequestStatus('');
    const payload = { ...signUp, fullName: signUp.fullName.trim(), workEmail: signUp.workEmail.trim().toLowerCase(), phoneNumber: signUp.phoneNumber.trim(), companyName: signUp.companyName.trim(), designation: signUp.designation.trim(), country: signUp.country.trim() };
    if (Object.values(payload).some((value) => !value.trim())) return setError('Complete all fields to submit a demo request.');
    if (payload.fullName.length < 2 || payload.companyName.length < 2 || payload.designation.length < 2 || payload.country.length < 2) return setError('Check your name, company, designation, and country. Each must contain at least 2 characters.');
    if (!emailPattern.test(payload.workEmail)) return setError('Enter a valid work email address.');
    const digits = payload.phoneNumber.replace(/\D/g, '');
    if (!/^[+\d\s\-()]+$/.test(payload.phoneNumber) || digits.length < 7 || digits.length > 15) return setError('Enter a valid mobile number with 7 to 15 digits.');

    setIsLoading(true);
    try {
      const result = await submitDemoRequest(payload);
      setRequestStatus(`Demo request submitted with status ${result.status}. This is not an account or demo-access approval.`);
      setSignUp(EMPTY_SIGNUP);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to submit your demo request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Welcome to Technomold HRMS"
      subtitle="Sign in to an existing workspace or request a demo for your company."
      maxWidthClass="max-w-xl"
    >
      <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800" role="tablist" aria-label="Account options">
        {(['sign-in', 'sign-up'] as const).map((option) => {
          const selected = mode === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="auth-entry-panel"
              onClick={() => { setMode(option); setPassword(''); setError(''); setRequestStatus(''); }}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${selected ? 'bg-white text-brand-700 shadow-sm dark:bg-slate-900 dark:text-brand-300' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'}`}
            >
              {option === 'sign-in' ? 'Sign In' : 'Sign Up'}
            </button>
          );
        })}
      </div>

      <div id="auth-entry-panel" role="tabpanel" aria-label={mode === 'sign-in' ? 'Sign In' : 'Sign Up'}>
        {mode === 'sign-in' ? (
          <form className="space-y-4" onSubmit={continueToHrms} noValidate>
            <div className="rounded-xl border border-brand-200 bg-brand-50/80 p-3 text-xs leading-relaxed text-brand-900 dark:border-brand-900 dark:bg-brand-950/40 dark:text-brand-200">
              Sign-in is handled by the existing HRMS application. This page does not send or store your password.
            </div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Work Email or Username
              <input className={`${inputClass} mt-1.5`} autoComplete="username" maxLength={254} value={identifier} disabled={isLoading} onChange={(event) => setIdentifier(event.target.value)} />
            </label>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Password
              <span className="relative mt-1.5 block">
                <input className={`${inputClass} pr-12`} type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} disabled={isLoading} onChange={(event) => setPassword(event.target.value)} />
                <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} disabled={isLoading} onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-2 inline-flex w-9 items-center justify-center rounded-md text-slate-500 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:opacity-50 dark:text-slate-400 dark:hover:text-white">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>
            <div className="flex justify-end">
              <button type="button" className="text-xs font-semibold text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-300" onClick={() => {
                const loginUrl = getLoginUrl();
                if (loginUrl) window.location.assign(loginUrl);
                else setError(`Password recovery is available through HRMS, but its address is not configured. Contact ${ENV.supportEmail}.`);
              }}>Forgot Password?</button>
            </div>
            {error ? <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">{error}</p> : null}
            {requestStatus ? <p role="status" className="rounded-lg bg-sky-50 px-3 py-2 text-xs leading-relaxed text-sky-800 dark:bg-sky-950/40 dark:text-sky-200">{requestStatus}</p> : null}
            <Button type="submit" fullWidth size="lg" disabled={isLoading}>
              {isLoading ? <><Loader2 className="h-4 w-4 animate-spin" />Opening HRMS Sign In…</> : <>Continue to Sign In<ArrowRight className="h-4 w-4" /></>}
            </Button>
            <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-400"><ShieldCheck className="h-3.5 w-3.5" />Credentials are verified only by the HRMS authentication service.</p>
          </form>
        ) : requestStatus ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300"><ShieldCheck className="h-6 w-6" /></div>
            <p role="status" className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{requestStatus}</p>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">The request must be approved before company registration. Demo access is granted only after registration verification and final approval.</p>
            <Button variant="outline" onClick={onClose}>Done</Button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={submitSignUp} noValidate>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">Start with a demo request. These extra details are required by the current request workflow.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Full Name *<input className={`${inputClass} mt-1.5`} autoComplete="name" maxLength={120} value={signUp.fullName} disabled={isLoading} onChange={(event) => updateSignUp('fullName', event.target.value)} /></label>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Work Email *<input className={`${inputClass} mt-1.5`} type="email" autoComplete="email" maxLength={254} value={signUp.workEmail} disabled={isLoading} onChange={(event) => updateSignUp('workEmail', event.target.value)} /></label>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Mobile Number *<input className={`${inputClass} mt-1.5`} type="tel" autoComplete="tel" maxLength={40} value={signUp.phoneNumber} disabled={isLoading} onChange={(event) => updateSignUp('phoneNumber', event.target.value)} /></label>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Company Name *<input className={`${inputClass} mt-1.5`} autoComplete="organization" maxLength={160} value={signUp.companyName} disabled={isLoading} onChange={(event) => updateSignUp('companyName', event.target.value)} /></label>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Designation *<input className={`${inputClass} mt-1.5`} autoComplete="organization-title" maxLength={120} value={signUp.designation} disabled={isLoading} onChange={(event) => updateSignUp('designation', event.target.value)} /></label>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Employee Count *<select className={`${inputClass} mt-1.5`} value={signUp.employeeCount} disabled={isLoading} onChange={(event) => updateSignUp('employeeCount', event.target.value)}><option value="">Select range</option><option>1–10</option><option>11–50</option><option>51–200</option><option>201–500</option><option>501+</option></select></label>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 sm:col-span-2">Country *<input className={`${inputClass} mt-1.5`} autoComplete="country-name" maxLength={80} value={signUp.country} disabled={isLoading} onChange={(event) => updateSignUp('country', event.target.value)} /></label>
            </div>
            {error ? <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">{error}</p> : null}
            <Button type="submit" fullWidth size="lg" disabled={isLoading}>
              {isLoading ? <><Loader2 className="h-4 w-4 animate-spin" />Submitting Demo Request…</> : <>Request Demo Approval<ArrowRight className="h-4 w-4" /></>}
            </Button>
            <p className="text-center text-[11px] leading-relaxed text-slate-400">Submitting this form does not create an account or grant access.</p>
          </form>
        )}
      </div>
    </Modal>
  );
}
