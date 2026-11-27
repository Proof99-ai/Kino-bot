'use client';

import { useEffect, useState } from 'react';
import JokeGenerator from './JokeGenerator';

type Zone = {
  city: string;
  country: string;
  timeZone: string;
  code: string;
};

const zones: Zone[] = [
  { city: 'Tashkent', country: 'Uzbekistan', timeZone: 'Asia/Tashkent', code: 'UZT' },
  { city: 'London', country: 'United Kingdom', timeZone: 'Europe/London', code: 'GMT' },
  { city: 'New York', country: 'United States', timeZone: 'America/New_York', code: 'ET' },
  { city: 'Tokyo', country: 'Japan', timeZone: 'Asia/Tokyo', code: 'JST' },
  { city: 'Dubai', country: 'United Arab Emirates', timeZone: 'Asia/Dubai', code: 'GST' },
];

function formatTime(date: Date, timeZone: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-GB', { ...options, timeZone }).format(date);
}

export default function Home() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="dashboard">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="World Clock home">
          <span className="brand-mark">◷</span>
          <span>meridian<span className="brand-dot">.</span></span>
        </a>
        <div className="topbar-right"><span className="live-dot" /> LIVE WORLD CLOCK</div>
      </header>

      <section className="hero" id="home">
        <div className="eyebrow"><span /> YOUR WORLD, IN SYNC</div>
        <h1>Time, everywhere.</h1>
        <p className="intro">A little perspective on the moment, wherever you are.</p>
        <div className="date-line">
          <span className="calendar-icon">▦</span>
          {now ? formatTime(now, 'UTC', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : 'Loading date…'}
          <span className="date-divider">·</span> Updates every second
        </div>
      </section>

      <section className="clock-grid" aria-label="Current time by city">
        {zones.map((zone, index) => (
          <article className={`clock-card ${index === 0 ? 'featured' : ''}`} key={zone.timeZone}>
            <div className="card-top">
              <div className="city-info">
                <span className="city-pin" aria-hidden="true">⌖</span>
                <div><h2>{zone.city}</h2><p>{zone.country}</p></div>
              </div>
              <span className="zone-code">{zone.code}</span>
            </div>
            <div className="clock-time" aria-label={now ? formatTime(now, zone.timeZone, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) : 'Loading time'}>
              {now ? formatTime(now, zone.timeZone, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) : '--:--:--'}
            </div>
            <div className="card-bottom">
              <span>{now ? formatTime(now, zone.timeZone, { weekday: 'short', month: 'short', day: 'numeric' }) : '—'}</span>
              <span className="utc-offset">UTC{now ? formatTime(now, zone.timeZone, { timeZoneName: 'shortOffset' }).split(' ').pop()?.replace('GMT', '') || '+0' : '…'}</span>
            </div>
            {index === 0 && <span className="home-label">HOME</span>}
          </article>
        ))}
      </section>

      <JokeGenerator />

      <footer className="footer">
        <span><span className="live-dot" /> All clocks are in sync</span>
        <span>Time zones adapt automatically for daylight saving</span>
      </footer>
    </main>
  );
}
