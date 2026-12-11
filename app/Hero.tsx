'use client';

import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile, projects } from '../content';
import HeroPortrait from './HeroPortrait';
import './hero.css';

const links = [
  { label: 'Work', href: '/works/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Contact', href: '/contact/' },
];

function ArrowDisc() {
  return <span className="abq-arrow" aria-hidden="true"><ArrowRight size={18} /></span>;
}

function HeroTitle() {
  const rail = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = rail.current;
    const title = word.current;
    if (!box || !title) return;
    let active = true;
    // A one-line first name fits the same title rail at every screen size.
    const fit = () => {
      if (active && title.offsetWidth > 0) {
        box.style.setProperty('--name-width', String(box.clientWidth / title.offsetWidth));
      }
    };
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    observer.observe(title);
    document.fonts.ready.then(fit);
    fit();
    return () => { active = false; observer.disconnect(); };
  }, []);

  return (
    <div ref={rail} className="abq-title-rail">
      <span className="abq-code" aria-hidden="true">&lt;h1&gt;</span>
      <h1 aria-label={profile.name}>
        <span className="abq-name" ref={word} aria-hidden="true">
          {'BASIT'.split('').map((letter, i) => (
            <span className="abq-letter" key={i} style={{ animationDelay: `${100 + i * 50}ms` }}>{letter}</span>
          ))}
        </span>
      </h1>
      <span className="abq-code abq-code-close" aria-hidden="true">&lt;/h1&gt;</span>
    </div>
  );
}

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobileNav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const menu = mobileNav.current;
    menu?.querySelector('a')?.focus();
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menu?.contains(target) && !menuButton.current?.contains(target)) setMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 901px)');
    const resize = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener('change', resize);
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    return () => {
      desktop.removeEventListener('change', resize);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
    };
  }, [menuOpen]);

  return (
    <section className="abq-hero" aria-label="Introduction">
      <div className="abq-hero-stage">
        <Link href="/" className="abq-wordmark" aria-label={profile.name + ', home'}>
          <span className="abq-avatar"><img src={profile.studio} alt="" width="1448" height="1086" /></span>
          {profile.name}
        </Link>
        <button type="button" ref={menuButton} className="abq-menu-button" aria-controls="hero-menu"
          aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav id="hero-menu" ref={mobileNav} hidden={!menuOpen} className="abq-mobile-links" aria-label="Mobile navigation"
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)
              && event.relatedTarget !== menuButton.current) setMenuOpen(false);
          }}>
          {links.map(link => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</Link>)}
        </nav>
        <HeroTitle />
        <div className="abq-portrait-stage"><HeroPortrait /></div>
        <div className="abq-hero-links">
          <p className="abq-role">Full stack developer</p>
          <div className="abq-actions">
            <Link className="abq-primary" href="/works/">View my work <ArrowDisc /></Link>
            <Link className="abq-contact-link" href="/contact/">Get in touch</Link>
          </div>
          <Link className="abq-project-summary" href="/works/">
            <span className="abq-project-marks" aria-hidden="true">
              {projects.slice(0, 3).map(p => (
                <span key={p.slug} style={{ backgroundColor: p.accent }}>{p.name.charAt(0)}</span>
              ))}
              <span>{projects.length.toString().padStart(2, '0')}</span>
            </span>
            <span>Selected projects<br />in React and WordPress</span>
          </Link>
        </div>
      </div>
      <aside className="abq-panel" aria-label="About Abdul Basit">
        <nav className="abq-panel-nav" aria-label="Portfolio navigation">
          {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="abq-panel-intro">
          <p>Hi, I’m <em>Basit.</em> I design and build <em>websites</em> for businesses, authors and creators.</p>
          <ul className="abq-capabilities">
            <li>React &amp; GSAP development</li>
            <li>WordPress &amp; e-commerce</li>
            <li>Figma &amp; Photoshop</li>
          </ul>
        </div>
        <div className="abq-panel-bottom">
          <span className="abq-caption">Résumé</span>
          <a className="abq-cv" href={profile.cv} download>
            <strong>{profile.name}</strong>
            <span className="abq-cv-role">Full Stack Developer · React &amp; WordPress</span>
            <span className="abq-cv-action">Download CV <ArrowDisc /></span>
          </a>
          <a className="abq-pdf-link abq-caption" href={profile.cv} target="_blank" rel="noreferrer">View PDF ↗</a>
          <div className="abq-availability"><span>Available for work</span><small>Freelance · Pakistan</small></div>
        </div>
      </aside>
    </section>
  );
}
