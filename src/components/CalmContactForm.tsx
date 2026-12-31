'use client';

import { getSiteCopy } from '@/content/siteCopy';
import type { SiteLocale } from '@/lib/siteLocale';
import { useEffect, useRef, useState } from 'react';

type SubmissionState = 'idle' | 'sending' | 'success' | 'error';

const emptyForm = { name: '', email: '', message: '' };
const fieldClass =
  'mt-1.5 block w-full rounded-[18px] border border-[#6b7382] bg-[#171e2b] px-5 py-3.5 text-[#f7f3ec]';

export default function CalmContactForm({ locale, openLabel }: { locale: SiteLocale; openLabel: string }) {
  const copy = getSiteCopy(locale).contact.form;
  const [isOpen, setIsOpen] = useState(false);
  const [values, setValues] = useState(emptyForm);
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<SubmissionState>('idle');
  const [feedback, setFeedback] = useState('');
  const nameInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) nameInput.current?.focus();
  }, [isOpen]);

  const errorMessage = (code?: string) => {
    if (code === 'missing_fields') return copy.validation.missingFields;
    if (code === 'invalid_email') return copy.validation.invalidEmail;
    if (code === 'message_too_short') return copy.validation.messageTooShort;
    return copy.error;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    setFeedback('');

    try {
      const response = await fetch('/contact/send.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !result?.ok) throw new Error(result?.error);
      setValues(emptyForm);
      setState('success');
    } catch (error) {
      setState('error');
      setFeedback(errorMessage(error instanceof Error ? error.message : undefined));
    }
  };

  if (state === 'success') {
    return <p className="mt-6 font-semibold" role="status">{copy.submitted}</p>;
  }

  if (!isOpen) {
    return (
      <button type="button" onClick={() => setIsOpen(true)} className="calm-pill mt-7">
        {openLabel}
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7 max-w-[500px] space-y-4 text-[15px] text-[#b4b9c4]">
      <input
        type="text"
        name="website"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <label className="block">
        {copy.name}
        <input
          ref={nameInput}
          name="name"
          type="text"
          required
          autoComplete="name"
          value={values.name}
          onChange={(event) => setValues({ ...values, name: event.target.value })}
          className={fieldClass}
        />
      </label>
      <label className="block">
        {copy.email}
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          value={values.email}
          onChange={(event) => setValues({ ...values, email: event.target.value })}
          className={fieldClass}
        />
      </label>
      <label className="block">
        {copy.message}
        <textarea
          name="message"
          required
          rows={5}
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
          className={`${fieldClass} resize-y`}
        />
      </label>
      <button type="submit" disabled={state === 'sending'} className="calm-pill">
        {state === 'sending' ? copy.sending : copy.submit}
      </button>
      <p role="status" aria-live="polite" className="text-[#ffb38a]">{feedback}</p>
    </form>
  );
}
