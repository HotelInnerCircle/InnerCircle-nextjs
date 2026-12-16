'use client';

import { useState } from 'react';
import { ArrowIcon } from './icons';
import { BOOK_URL } from './ui';

const today = () => new Date().toISOString().slice(0, 10);

/** Booking widget: collects dates/guests and hands off to the ResAvenue booking engine. */
export default function AvailabilityBar() {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState('2');

  const onSubmit = (e) => {
    e.preventDefault();
    const url = new URL(BOOK_URL);
    url.searchParams.set('adult_1', adults);
    window.open(url.toString(), '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Check availability"
      className="flex flex-wrap items-end gap-4 glass-strong rounded-[32px] p-4 sm:p-[22px]"
    >
      <label className="field-label flex-[1_1_170px]">
        Check-in
        <input
          type="date"
          className="field"
          min={today()}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
        />
      </label>
      <label className="field-label flex-[1_1_170px]">
        Check-out
        <input
          type="date"
          className="field"
          min={checkIn || today()}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </label>
      <label className="field-label flex-[1_1_150px]">
        Guests
        <select className="field" value={adults} onChange={(e) => setAdults(e.target.value)}>
          <option value="1">1 adult</option>
          <option value="2">2 adults</option>
          <option value="3">3 adults</option>
        </select>
      </label>
      <label className="field-label flex-[1_1_130px]">
        Rooms
        <select className="field" defaultValue="1">
          <option value="1">1 room</option>
          <option value="2">2 rooms</option>
          <option value="3">3 rooms</option>
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex min-h-[50px] flex-[1_1_210px] cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-0 bg-gold px-6 text-[15px] font-semibold text-ink hover:bg-gold-light"
      >
        Check availability
        <ArrowIcon size={18} />
      </button>
    </form>
  );
}
