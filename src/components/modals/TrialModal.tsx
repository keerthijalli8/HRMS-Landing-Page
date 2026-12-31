import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PRICING_PLANS } from '../../data';
import { submitTrialRequest } from '../../services/api';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import type { AuthEntryMode } from './AuthEntryModal';

interface TrialModalProps {
  open: boolean;
  initialEmail?: string;
  initialPlan?: string;
  onClose: () => void;
  onOpenAuth: (mode: AuthEntryMode) => void;
}

export function TrialModal({
  open,
  initialEmail = '',
  initialPlan = 'Professional',
  onClose,
  onOpenAuth,
}: TrialModalProps) {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [teamSize, setTeamSize] = useState('11–50 employees');
  const [plan, setPlan] = useState(initialPlan);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setFullName('');
      setCompany('');
      setEmail(initialEmail);
      setPlan(initialPlan);
      setError('');
      setSubmitted(false);
      setIsSubmitting(false);
    }
  }, [open, initialEmail, initialPlan]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() || !company.trim() || !email.trim()) {
      setError('Please complete your name, company name, and work email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      await submitTrialRequest({ fullName: fullName.trim(), companyName: company.trim(), workEmail: email.trim(), teamSize, plan });
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to submit your trial request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={submitted ? 'Trial request received' : 'Start your 14-day free trial'}
      subtitle={
        submitted
          ? 'Your request is pending setup review. The Technomold team will follow up about next steps.'
          : 'No credit card required. Full access to Face ID, GPS, Leave & Payroll modules.'
      }
    >
      {submitted ? (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Welcome aboard, {fullName}!
            </p>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              We&apos;ve captured your request for <strong>{company}</strong> ({plan} plan ·{' '}
              {teamSize}) under <strong>{email}</strong>. Workspace access is not active yet.
            </p>
          </div>
          <Button variant="outline" onClick={onClose} className="w-full">
            Back to Landing Page
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="trial-name"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Full Name *
              </label>
              <input
                id="trial-name"
                type="text"
                autoComplete="name"
                maxLength={120}
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Ananya Reddy"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label
                htmlFor="trial-company"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Company Name *
              </label>
              <input
                id="trial-company"
                type="text"
                autoComplete="organization"
                maxLength={160}
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Acme Tech Pvt Ltd"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="trial-email"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Work Email *
            </label>
            <input
              id="trial-email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.in"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="trial-size"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Team Size
              </label>
              <select
                id="trial-size"
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option>1–10 employees</option>
                <option>11–50 employees</option>
                <option>51–200 employees</option>
                <option>200+ employees</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="trial-plan"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Preferred Plan
              </label>
              <select
                id="trial-plan"
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {PRICING_PLANS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error ? (
            <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
              {error}
            </p>
          ) : null}

          <Button type="submit" fullWidth size="lg" className="mt-2" disabled={isSubmitting}>
            {isSubmitting ? 'Sending request…' : 'Request Free Trial Workspace'}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <p className="text-center text-[11px] text-slate-400">
            Already have an account?{' '}
            <button type="button" onClick={() => { onClose(); onOpenAuth('sign-in'); }} className="font-semibold text-brand-600 hover:underline dark:text-brand-400">Sign in here</button>
            {' · '}
            <button type="button" onClick={() => { onClose(); onOpenAuth('sign-up'); }} className="font-semibold text-brand-600 hover:underline dark:text-brand-400">Sign up</button>
          </p>
        </form>
      )}
    </Modal>
  );
}
