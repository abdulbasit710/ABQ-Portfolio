'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { ArrowRight, LockKeyhole, UnlockKeyhole } from 'lucide-react';
import './unlock-screen.css';

const SESSION_KEY = 'abq-portfolio-unlocked';
const UNLOCK_THRESHOLD = 0.9;

export default function UnlockScreen({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<'locked' | 'unlocking' | 'unlocked'>('locked');
  const [clientReady, setClientReady] = useState(false);
  const [clock, setClock] = useState({ time: '9:41', date: 'Welcome to my portfolio' });
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLButtonElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; startX: number; travel: number } | null>(null);
  const currentProgress = useRef(0);
  const opening = useRef(false);
  const revealTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const locked = phase !== 'unlocked';

  useEffect(() => {
    setClientReady(true);
    try {
      if (sessionStorage.getItem(SESSION_KEY) === 'true') {
        setPhase('unlocked');
        return;
      }
    } catch { /* The intro also works when browser storage is unavailable. */ }

    const updateClock = () => {
      const now = new Date();
      setClock({
        time: now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(/\s?[AP]M$/, ''),
        date: now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
      });
    };
    updateClock();
    const interval = setInterval(updateClock, 15_000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    root.dataset.portfolioLocked = 'true';
    root.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    thumb.current?.focus({ preventScroll: true });
    return () => {
      delete root.dataset.portfolioLocked;
      root.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [locked]);

  useEffect(() => () => {
    if (revealTimer.current) clearTimeout(revealTimer.current);
  }, []);

  useEffect(() => {
    if (phase !== 'unlocked' || !opening.current) return;
    let destination: HTMLElement | null = null;
    const hash = window.location.hash.slice(1);
    if (hash) {
      try { destination = document.getElementById(decodeURIComponent(hash)); }
      catch { destination = document.getElementById(hash); }
    }
    destination ??= content.current?.querySelector<HTMLElement>('h1, main, a') ?? null;
    if (destination) {
      if (!destination.matches('a, button, input, [tabindex]')) destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    }
  }, [phase]);

  function unlock() {
    if (opening.current || phase !== 'locked') return;
    opening.current = true;
    gesture.current = null;
    currentProgress.current = 1;
    setProgress(1);
    setDragging(false);
    setPhase('unlocking');
    try { sessionStorage.setItem(SESSION_KEY, 'true'); }
    catch { /* Keep the current visit unlocked even if storage is blocked. */ }
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 680;
    revealTimer.current = setTimeout(() => setPhase('unlocked'), delay);
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    if (phase !== 'locked' || !event.isPrimary || event.button !== 0 || !track.current) return;
    event.currentTarget.focus({ preventScroll: true });
    gesture.current = {
      id: event.pointerId,
      startX: event.clientX,
      travel: Math.max(1, track.current.clientWidth - event.currentTarget.offsetWidth - 12),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    currentProgress.current = 0;
    setProgress(0);
    setDragging(true);
  }

  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId) return;
    const next = Math.max(0, Math.min(1, (event.clientX - active.startX) / active.travel));
    currentProgress.current = next;
    setProgress(next);
  }

  function finishDrag(event: PointerEvent<HTMLButtonElement>, cancelled = false) {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    setDragging(false);
    if (!cancelled && currentProgress.current >= UNLOCK_THRESHOLD) unlock();
    else {
      currentProgress.current = 0;
      setProgress(0);
    }
  }

  const sliderStyle = { '--unlock-progress': progress } as CSSProperties;

  return (
    <div className={`portfolio-gate is-${phase}`}>
      <div ref={content} className="portfolio-content" inert={locked && clientReady} aria-hidden={locked && clientReady ? true : undefined}>
        {children}
      </div>
      {locked && (
        <section className="iphone-lock" role="dialog" aria-modal="true" aria-labelledby="lock-title" aria-describedby="unlock-instructions"
          onKeyDown={event => {
            if (event.key !== 'Tab') return;
            const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)');
            if (!buttons.length) { event.preventDefault(); return; }
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }}>
          <div className="iphone-lock-wallpaper" aria-hidden="true" />

          <div className="iphone-lock-top">
            <div className="iphone-status" aria-hidden="true">
              <span className="iphone-carrier"><span className="iphone-signal"><i /><i /><i /><i /><i /></span> ABQ <span className="iphone-network">3G</span></span>
              <LockKeyhole size={13} strokeWidth={2.6} />
              <span className="iphone-charge">100% <span className="iphone-battery"><i /></span></span>
            </div>
            <div className="iphone-clock">
              <span className="iphone-time" suppressHydrationWarning>{clock.time}</span>
              <span className="iphone-date" suppressHydrationWarning>{clock.date}</span>
            </div>
          </div>

          <div className="iphone-welcome">
            <div className="iphone-app-icon" aria-hidden="true">abq<span>.</span></div>
            <div>
              <p className="iphone-notification-label">PORTFOLIO <span>now</span></p>
              <h1 id="lock-title">Abdul Basit Qureshi</h1>
              <p>Full stack developer. Ready when you are.</p>
            </div>
          </div>

          <div className="iphone-lock-bottom">
            <p className="iphone-unlock-caption" id="unlock-instructions">A familiar gesture. A new place to explore.</p>
            <div ref={track} className={`iphone-slider${dragging ? ' is-dragging' : ''}`} style={sliderStyle}>
              <span className="iphone-slider-label" aria-hidden="true">{phase === 'unlocking' ? 'welcome in' : 'slide to unlock'}</span>
              <button ref={thumb} className="iphone-slider-thumb" type="button"
                aria-label="Unlock portfolio. Drag right or press Enter."
                disabled={phase === 'unlocking'}
                onPointerDown={startDrag} onPointerMove={moveDrag}
                onPointerUp={event => finishDrag(event)}
                onPointerCancel={event => finishDrag(event, true)}
                onLostPointerCapture={event => finishDrag(event, true)}
                onClick={event => { if (event.detail === 0) unlock(); }}>
                {phase === 'unlocking' ? <UnlockKeyhole size={28} strokeWidth={2.6} /> : <ArrowRight size={36} strokeWidth={3.3} />}
              </button>
            </div>
            <button className="iphone-keyboard-unlock" type="button" onClick={unlock} disabled={phase === 'unlocking'}>Enter portfolio <ArrowRight size={12} aria-hidden="true" /></button>
          </div>
        </section>
      )}
      <noscript><style>{`.iphone-lock{display:none!important}.portfolio-content{opacity:1!important;filter:none!important}`}</style></noscript>
    </div>
  );
}
