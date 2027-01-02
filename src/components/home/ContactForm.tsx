'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { sendEnquiry } from '@/app/actions/contact';
import { Button } from '@/components/ui/Button';
import { site } from '@/content/site';
import { checkEnquiry, needs } from '@/lib/enquiry';
import { ContactIcon } from './ContactIcon';
import styles from './Contact.module.css';

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'limited';
type Fields = { need: string; name: string; email: string; message: string; company: string };

const empty: Fields = { need: '', name: '', email: '', message: '', company: '' };

type Props = { title: string; text: string; button: string; next: string };

export function ContactForm({ title, text, button, next }: Props) {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const startedAt = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === 'sent') done.current?.focus();
  }, [status]);

  const set = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
  };

  const focusFirstError = (errs: Record<string, string>) => {
    const first = ['need', 'name', 'email', 'message'].find((k) => errs[k]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return; // double click

    const errs = checkEnquiry(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      focusFirstError(errs);
      return;
    }

    setStatus('sending');
    try {
      const result = await sendEnquiry({ ...fields, startedAt: startedAt.current });
      if (result.ok) {
        setStatus('sent');
        setFields(empty);
      } else if (result.reason === 'invalid') {
        setErrors(result.errors);
        setStatus('idle');
        focusFirstError(result.errors);
      } else {
        setStatus(result.reason);
      }
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <div ref={done} className={styles.done} tabIndex={-1} role="status">
        <span className={styles.doneMark} aria-hidden="true" />
        <h3 className={styles.doneTitle}>Thanks, we have your message.</h3>
        <p className="t-body-l t-muted">{next}</p>
        <Button variant="ghost" onClick={() => setStatus('idle')}>
          Send another
        </Button>
      </div>
    );
  }

  const err = (key: string) =>
    errors[key] ? (
      <p id={`${key}-error`} className={styles.error}>
        {errors[key]}
      </p>
    ) : null;

  return (
    <form
      ref={form}
      className={styles.form}
      onSubmit={onSubmit}
      noValidate
      // Without JavaScript the form opens the visitor's email app instead.
      action={`mailto:${site.email}`}
      method="post"
      encType="text/plain"
    >
      <div className={styles.formHead}>
        <h3 className={styles.formTitle}>{title}</h3>
        <p className="t-body t-muted">{text}</p>
      </div>

      <fieldset className={styles.needs} aria-describedby={errors.need ? 'need-error' : undefined}>
        <legend className={styles.legend}>What do you need?</legend>
        <div className={styles.choices}>
          {needs.map((n) => (
            <label key={n} className={styles.choice}>
              <input
                type="radio"
                name="need"
                value={n}
                checked={fields.need === n}
                onChange={() => set('need')(n)}
              />
              <span>
                <ContactIcon name={n} />
                {n}
              </span>
            </label>
          ))}
        </div>
        {err('need')}
      </fieldset>

      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>Name</span>
          <input
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            value={fields.name}
            onChange={(e) => set('name')(e.target.value)}
            aria-invalid={!!errors.name || undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {err('name')}
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={fields.email}
            onChange={(e) => set('email')(e.target.value)}
            aria-invalid={!!errors.email || undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {err('email')}
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>Message</span>
        <textarea
          name="message"
          rows={5}
          placeholder="What do you want to build, and who is it for?"
          value={fields.message}
          onChange={(e) => set('message')(e.target.value)}
          aria-invalid={!!errors.message || undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {err('message')}
      </label>

      {/* Hidden from people; bots tend to fill it in. */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" value={fields.company} onChange={(e) => set('company')(e.target.value)} />
        </label>
      </div>

      {(status === 'failed' || status === 'limited') && (
        <p className={styles.alert} role="alert">
          {status === 'limited'
            ? 'That is a lot of messages in a short time. Please wait a few minutes, or email us at '
            : 'Your message could not be sent. Nothing you typed is lost. Try again, or email us at '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}

      <div className={styles.submit}>
        <Button type="submit" className={styles.send} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : button}
        </Button>
        <p className={styles.note}>
          <ContactIcon name="lock" />
          <span>
            {next} <a href="/privacy">Privacy</a>
          </span>
        </p>
      </div>
    </form>
  );
}
