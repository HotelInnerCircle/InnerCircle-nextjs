'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';

const EMPTY = { name: '', number: '', email: '', type: 'Wedding or reception', date: '', guests: '', details: '' };

/** Banquet / event enquiry. Saved through the existing /api/contact endpoint. */
export default function EnquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Please enter your name.';
    if (!/^[0-9]{10}$/.test(form.number.replace(/[\s+-]/g, '').slice(-10)))
      err.number = 'Please enter a 10-digit phone number.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Please enter a valid email address.';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);

    const message = [
      `[Event enquiry] ${form.type}`,
      form.date && `Date: ${form.date}`,
      form.guests && `Guests: ${form.guests}`,
      form.details.trim() && `Details: ${form.details.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
      .slice(0, 2000);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          number: form.number.replace(/[\s+-]/g, '').slice(-10),
          message,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      toast.success('Thank you. Our events team will be in touch shortly.');
      setForm(EMPTY);
      setErrors({});
    } catch {
      toast.error('Sorry, that did not go through. Please call us on +91 99516 99516.');
    } finally {
      setSending(false);
    }
  };

  const errText = (key) =>
    errors[key] ? (
      <span id={`${key}-error`} className="text-xs font-medium normal-case tracking-normal text-[#F0A48C]">
        {errors[key]}
      </span>
    ) : null;

  const labelCls = 'field-label text-xs tracking-[0.14em]';

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex min-w-0 flex-[1.4_1_520px] flex-wrap gap-[18px] rounded-[36px] border border-line-2 bg-ink-2 p-6 sm:p-9"
    >
      <label className={`${labelCls} flex-[1_1_240px]`}>
        Full name
        <input
          type="text"
          autoComplete="name"
          className="field"
          value={form.name}
          onChange={set('name')}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errText('name')}
      </label>
      <label className={`${labelCls} flex-[1_1_240px]`}>
        Phone
        <input
          type="tel"
          autoComplete="tel"
          className="field"
          value={form.number}
          onChange={set('number')}
          aria-invalid={!!errors.number}
          aria-describedby={errors.number ? 'number-error' : undefined}
        />
        {errText('number')}
      </label>
      <label className={`${labelCls} flex-[1_1_100%]`}>
        Email
        <input
          type="email"
          autoComplete="email"
          className="field"
          value={form.email}
          onChange={set('email')}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errText('email')}
      </label>
      <label className={`${labelCls} flex-[1_1_200px]`}>
        Event type
        <select className="field" value={form.type} onChange={set('type')}>
          <option>Wedding or reception</option>
          <option>Corporate event</option>
          <option>Birthday or anniversary</option>
          <option>Private dinner</option>
          <option>Something else</option>
        </select>
      </label>
      <label className={`${labelCls} flex-[1_1_150px]`}>
        Date
        <input type="date" className="field" value={form.date} onChange={set('date')} />
      </label>
      <label className={`${labelCls} flex-[1_1_110px]`}>
        Guests
        <input type="number" min="1" className="field" value={form.guests} onChange={set('guests')} />
      </label>
      <label className={`${labelCls} flex-[1_1_100%]`}>
        Tell us about your event
        <textarea
          rows={4}
          className="field resize-y py-3.5"
          value={form.details}
          onChange={set('details')}
          maxLength={1800}
        />
      </label>
      <button
        type="submit"
        disabled={sending}
        className="min-h-[54px] flex-[1_1_100%] cursor-pointer rounded-full border-0 bg-gold text-base font-semibold text-ink hover:bg-gold-light disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  );
}
