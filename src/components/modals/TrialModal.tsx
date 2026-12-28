import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { getLoginUrl } from '../../config/env';
import { PRICING_PLANS } from '../../data';
import { submitTrialRequest } from '../../services/api';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface TrialModalProps {
  open: boolean;
  initialEmail?: string;
  initialPlan?: string;
  onClose: () => void;
}

export function TrialModal({
  open,
  initialEmail = '',
  initialPlan = 'Professional',
  onClose,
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
      setEmail(initialEmail);
      setPlan(initialPlan);
      setError('');
      setSubmitted(false);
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
      title={submitted ? 'Your trial workspace request is ready!' : 'Start your 14-day free trial'}
      subtitle={
        submitted
          ? 'Your request has been sent to the Technomold team. They will follow up with workspace setup details.'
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
              {teamSize}) under <strong>{email}</strong>.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
            <a
              href={getLoginUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Open HRMS App
              <ExternalLink className="h-4 w-4" />
            </a>
            <Button variant="outline" onClick={onClose} className="flex-1">
              Back to Landing Page
            </Button>
          </div>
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
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
              {error}
            </p>
          ) : null}

          <Button type="submit" fullWidth size="lg" className="mt-2" disabled={isSubmitting}>
            {isSubmitting ? 'Sending request…' : 'Request Free Trial Workspace'}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <p className="text-center text-[11px] text-slate-400">
            Already have an account?{' '}
            <a
              href={getLoginUrl()}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-brand-600 hover:underline dark:text-brand-400"
            >
              Sign in here
            </a>
          </p>
        </form>
      )}
    </Modal>
  );
}
