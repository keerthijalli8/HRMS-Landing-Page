import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export type DemoRequestStatus = 'Pending Approval';

export interface DemoRequestPayload {
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  preferredDate: string;
  preferredTimeSlot: string;
  productInterest: string;
  additionalRequirements: string;
  status: DemoRequestStatus;
}

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitRequest: (payload: DemoRequestPayload) => Promise<void>;
}

type FieldKey =
  | 'fullName'
  | 'companyName'
  | 'workEmail'
  | 'phoneNumber'
  | 'preferredDate'
  | 'preferredTimeSlot'
  | 'productInterest'
  | 'additionalRequirements';

type FieldErrors = Partial<Record<FieldKey, string>>;

const TIME_SLOTS = [
  '10:30 AM IST',
  '12:00 PM IST',
  '03:00 PM IST',
  '04:30 PM IST',
] as const;

const PRODUCT_INTERESTS = [
  'Full HRMS Walkthrough',
  'Face Biometric Attendance',
  'Payroll & Form 16',
  'Multi-Tenant Enterprise Setup',
] as const;

const MAX_REQUIREMENTS_LENGTH = 500;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s\-()]+$/;

const SLOT_SECONDS: Record<(typeof TIME_SLOTS)[number], number> = {
  '10:30 AM IST': 10 * 3600 + 30 * 60,
  '12:00 PM IST': 12 * 3600,
  '03:00 PM IST': 15 * 3600,
  '04:30 PM IST': 16 * 3600 + 30 * 60,
};

function getIstClock() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    todayIso: `${values.year}-${values.month}-${values.day}`,
    seconds: Number(values.hour) * 3600 + Number(values.minute) * 60 + Number(values.second),
  };
}

const getNextAvailableSlot = (date: string, clock = getIstClock()) =>
  TIME_SLOTS.find((slot) => date !== clock.todayIso || SLOT_SECONDS[slot] > clock.seconds) ?? null;

const isSlotPassed = (slot: string, date: string, clock: ReturnType<typeof getIstClock>) =>
  date === clock.todayIso && (SLOT_SECONDS[slot as keyof typeof SLOT_SECONDS] ?? Infinity) <= clock.seconds;

const isRealCalendarDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
};

export function validateDemoRequest(
  values: Omit<DemoRequestPayload, 'status'>,
  todayIso: string,
): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least 2 characters for your full name.';
  }

  if (!values.companyName.trim()) {
    errors.companyName = 'Company name is required.';
  } else if (values.companyName.trim().length < 2) {
    errors.companyName = 'Please enter a valid company name.';
  }

  if (!values.workEmail.trim()) {
    errors.workEmail = 'Work email is required.';
  } else if (!EMAIL_REGEX.test(values.workEmail.trim())) {
    errors.workEmail = 'Please enter a valid work email address (e.g. name@company.in).';
  }

  const rawPhone = values.phoneNumber.trim();
  const phoneDigits = rawPhone.replace(/\D/g, '');
  if (!rawPhone) {
    errors.phoneNumber = 'Phone number is required.';
  } else if (
    !PHONE_ALLOWED_REGEX.test(rawPhone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    errors.phoneNumber =
      'Please enter a valid phone number (7–15 digits, e.g. +91 98765 43210).';
  }

  if (!values.preferredDate) {
    errors.preferredDate = 'Please select a preferred demo date.';
  } else if (!isRealCalendarDate(values.preferredDate)) {
    errors.preferredDate = 'Please enter a valid calendar date.';
  } else if (values.preferredDate < todayIso) {
    errors.preferredDate = 'Please select today or a future date for the demo.';
  }

  if (!values.preferredTimeSlot) {
    errors.preferredTimeSlot = 'Please select a preferred time slot.';
  }

  if (!values.productInterest) {
    errors.productInterest = 'Please choose a product interest.';
  }

  if (values.additionalRequirements.length > MAX_REQUIREMENTS_LENGTH) {
    errors.additionalRequirements = `Please keep additional requirements under ${MAX_REQUIREMENTS_LENGTH} characters.`;
  }

  return errors;
}

const formatDisplayDate = (isoDate: string): string => {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const INPUT_BASE =
  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500';

const inputClasses = (hasError: boolean) =>
  `${INPUT_BASE} ${
    hasError
      ? 'border-rose-400 focus:border-rose-500 dark:border-rose-500 dark:focus:border-rose-400'
      : 'border-slate-200 focus:border-brand-500 dark:border-slate-700 dark:focus:border-brand-400'
  }`;

export function DemoModal({ open, onClose, onSubmitRequest }: DemoModalProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState<string>(() => getNextAvailableSlot('') ?? TIME_SLOTS[0]);
  const [productInterest, setProductInterest] = useState<string>(PRODUCT_INTERESTS[0]);
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<DemoRequestPayload | null>(null);
  const [istClock, setIstClock] = useState(getIstClock);

  const submittingRef = useRef(false);
  const sessionRef = useRef(0);

  const todayIso = istClock.todayIso;

  useEffect(() => {
    if (open) {
      sessionRef.current += 1;
      submittingRef.current = false;
      setIsSubmitting(false);
      setErrors({});
      setSubmitError('');
      setSubmittedRequest(null);
      setIstClock(getIstClock());
      setPreferredTimeSlot(getNextAvailableSlot('') ?? TIME_SLOTS[0]);
    } else {
      sessionRef.current += 1;
      submittingRef.current = false;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => {
      const clock = getIstClock();
      setIstClock(clock);
      setPreferredTimeSlot((current) => isSlotPassed(current, preferredDate, clock)
        ? getNextAvailableSlot(preferredDate, clock) ?? current
        : current);
    }, 15_000);
    return () => window.clearInterval(timer);
  }, [open, preferredDate]);

  const clearFieldError = (field: FieldKey) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent duplicate submissions while a request is already processing.
    if (submittingRef.current || isSubmitting) return;

    const currentClock = getIstClock();
    const currentToday = currentClock.todayIso;
    const formValues = {
      fullName,
      companyName,
      workEmail,
      phoneNumber,
      preferredDate,
      preferredTimeSlot,
      productInterest,
      additionalRequirements,
    };

    const validationErrors = validateDemoRequest(formValues, currentToday);
    if (preferredDate === currentToday && isSlotPassed(preferredTimeSlot, preferredDate, currentClock)) {
      validationErrors.preferredTimeSlot = 'That time has passed in India. Please choose another slot or date.';
    }
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError('Please review the highlighted fields and try again.');
      return;
    }

    const payload: DemoRequestPayload = {
      fullName: formValues.fullName.trim(),
      companyName: formValues.companyName.trim(),
      workEmail: formValues.workEmail.trim(),
      phoneNumber: formValues.phoneNumber.trim(),
      preferredDate: formValues.preferredDate,
      preferredTimeSlot: formValues.preferredTimeSlot,
      productInterest: formValues.productInterest,
      additionalRequirements: formValues.additionalRequirements.trim(),
      status: 'Pending Approval',
    };

    const requestSession = sessionRef.current;
    submittingRef.current = true;
    setIsSubmitting(true);
    setErrors({});
    setSubmitError('');

    try {
      await onSubmitRequest(payload);

      if (sessionRef.current === requestSession) {
        setSubmittedRequest(payload);
        setFullName('');
        setCompanyName('');
        setWorkEmail('');
        setPhoneNumber('');
        setPreferredDate('');
        setPreferredTimeSlot(getNextAvailableSlot('') ?? TIME_SLOTS[0]);
        setProductInterest(PRODUCT_INTERESTS[0]);
        setAdditionalRequirements('');
      }
    } catch (error) {
      if (sessionRef.current === requestSession) {
        setSubmitError(error instanceof Error ? error.message : 'Unable to submit your demo request right now. Please try again shortly.');
      }
    } finally {
      if (sessionRef.current === requestSession) {
        submittingRef.current = false;
        setIsSubmitting(false);
      }
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={submittedRequest ? 'Request received' : 'Book a 15-minute live demo'}
      subtitle={
        submittedRequest
          ? 'Your demo request is awaiting review by the platform team.'
          : 'Walk through Face Attendance, Payroll, and all 6 role-based portals with our team.'
      }
    >
      {submittedRequest ? (
        <div className="space-y-5">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-inset ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/80">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Request status: {submittedRequest.status}
            </div>
            <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Thank you, {submittedRequest.fullName}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Your demo request has been captured with status{' '}
              <strong>Pending Approval</strong> and is awaiting review and approval by the
              platform team before a demo slot is confirmed.
            </p>
          </div>

          <dl className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 text-xs dark:divide-slate-800 dark:border-slate-700 dark:bg-slate-800/50">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">Registered email</dt>
              <dd className="truncate font-semibold text-slate-900 dark:text-white">
                {submittedRequest.workEmail}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">Company</dt>
              <dd className="truncate font-semibold text-slate-900 dark:text-white">
                {submittedRequest.companyName}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">Selected date &amp; time</dt>
              <dd className="font-semibold text-slate-900 dark:text-white">
                {formatDisplayDate(submittedRequest.preferredDate)} ·{' '}
                {submittedRequest.preferredTimeSlot}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">Product interest</dt>
              <dd className="truncate font-semibold text-slate-900 dark:text-white">
                {submittedRequest.productInterest}
              </dd>
            </div>
          </dl>

          <Button fullWidth onClick={onClose}>
            Done
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="demo-name"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Full Name *
              </label>
              <input
                id="demo-name"
                type="text"
                autoComplete="name"
                value={fullName}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'demo-name-error' : undefined}
                onChange={(e) => {
                  setFullName(e.target.value);
                  clearFieldError('fullName');
                }}
                placeholder="e.g. Ananya Reddy"
                className={inputClasses(Boolean(errors.fullName))}
              />
              {errors.fullName ? (
                <p
                  id="demo-name-error"
                  role="alert"
                  className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                >
                  {errors.fullName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="demo-company"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Company Name *
              </label>
              <input
                id="demo-company"
                type="text"
                autoComplete="organization"
                value={companyName}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.companyName)}
                aria-describedby={errors.companyName ? 'demo-company-error' : undefined}
                onChange={(e) => {
                  setCompanyName(e.target.value);
                  clearFieldError('companyName');
                }}
                placeholder="e.g. Acme Tech Pvt Ltd"
                className={inputClasses(Boolean(errors.companyName))}
              />
              {errors.companyName ? (
                <p
                  id="demo-company-error"
                  role="alert"
                  className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                >
                  {errors.companyName}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="demo-email"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Work Email *
              </label>
              <input
                id="demo-email"
                type="email"
                autoComplete="email"
                value={workEmail}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.workEmail)}
                aria-describedby={errors.workEmail ? 'demo-email-error' : undefined}
                onChange={(e) => {
                  setWorkEmail(e.target.value);
                  clearFieldError('workEmail');
                }}
                placeholder="you@company.in"
                className={inputClasses(Boolean(errors.workEmail))}
              />
              {errors.workEmail ? (
                <p
                  id="demo-email-error"
                  role="alert"
                  className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                >
                  {errors.workEmail}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="demo-phone"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Phone Number *
              </label>
              <input
                id="demo-phone"
                type="tel"
                autoComplete="tel"
                value={phoneNumber}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.phoneNumber)}
                aria-describedby={errors.phoneNumber ? 'demo-phone-error' : undefined}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  clearFieldError('phoneNumber');
                }}
                placeholder="+91 98765 43210"
                className={inputClasses(Boolean(errors.phoneNumber))}
              />
              {errors.phoneNumber ? (
                <p
                  id="demo-phone-error"
                  role="alert"
                  className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                >
                  {errors.phoneNumber}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="demo-date"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Preferred Demo Date *
              </label>
              <input
                id="demo-date"
                type="date"
                min={todayIso}
                value={preferredDate}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={errors.preferredDate ? 'demo-date-error' : undefined}
                onChange={(e) => {
                  setPreferredDate(e.target.value);
                  const nextSlot = getNextAvailableSlot(e.target.value, istClock);
                  if (nextSlot) setPreferredTimeSlot(nextSlot);
                  clearFieldError('preferredDate');
                }}
                className={inputClasses(Boolean(errors.preferredDate))}
              />
              {errors.preferredDate ? (
                <p
                  id="demo-date-error"
                  role="alert"
                  className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                >
                  {errors.preferredDate}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="demo-focus"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Product Interest *
              </label>
              <select
                id="demo-focus"
                value={productInterest}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.productInterest)}
                aria-describedby={errors.productInterest ? 'demo-focus-error' : undefined}
                onChange={(e) => {
                  setProductInterest(e.target.value);
                  clearFieldError('productInterest');
                }}
                className={inputClasses(Boolean(errors.productInterest))}
              >
                {PRODUCT_INTERESTS.map((interest) => (
                  <option key={interest} value={interest}>
                    {interest}
                  </option>
                ))}
              </select>
              {errors.productInterest ? (
                <p
                  id="demo-focus-error"
                  role="alert"
                  className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                >
                  {errors.productInterest}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <Clock className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
              Preferred Time Slot *
            </span>
            <div
              role="radiogroup"
              aria-label="Preferred time slot"
              className="grid grid-cols-2 gap-2"
            >
              {TIME_SLOTS.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={preferredTimeSlot === option}
                  disabled={isSubmitting || isSlotPassed(option, preferredDate, istClock)}
                  onClick={() => {
                    setPreferredTimeSlot(option);
                    clearFieldError('preferredTimeSlot');
                  }}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
                    preferredTimeSlot === option
                      ? 'border-brand-600 bg-brand-50 text-brand-700 dark:border-brand-400 dark:bg-brand-950/60 dark:text-brand-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            {errors.preferredTimeSlot ? (
              <p
                role="alert"
                className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400"
              >
                {errors.preferredTimeSlot}
              </p>
            ) : null}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="demo-requirements"
                className="text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Additional Requirements{' '}
                <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <span className="text-[11px] text-slate-400">
                {additionalRequirements.length}/{MAX_REQUIREMENTS_LENGTH}
              </span>
            </div>
            <textarea
              id="demo-requirements"
              rows={3}
              maxLength={MAX_REQUIREMENTS_LENGTH}
              value={additionalRequirements}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.additionalRequirements)}
              aria-describedby={
                errors.additionalRequirements ? 'demo-requirements-error' : undefined
              }
              onChange={(e) => {
                setAdditionalRequirements(e.target.value);
                clearFieldError('additionalRequirements');
              }}
              placeholder="Share team size, branch count, shift needs, or specific integrations..."
              className={`${inputClasses(Boolean(errors.additionalRequirements))} resize-none`}
            />
            {errors.additionalRequirements ? (
              <p
                id="demo-requirements-error"
                role="alert"
                className="mt-1 text-[11px] font-medium text-rose-600 dark:text-rose-400"
              >
                {errors.additionalRequirements}
              </p>
            ) : null}
          </div>

          {submitError ? (
            <p
              role="alert"
              className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
            >
              {submitError}
            </p>
          ) : null}

          <Button type="submit" fullWidth size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting Request...
              </>
            ) : (
              <>
                <Calendar className="h-4 w-4" />
                Request Demo Approval
              </>
            )}
          </Button>
          <p className="text-center text-[11px] text-slate-400">
            Requests are saved with <strong>Pending Approval</strong> status for platform team review.
          </p>
        </form>
      )}
    </Modal>
  );
}
