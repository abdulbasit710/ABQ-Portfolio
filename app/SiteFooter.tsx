'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { profile, services } from '../content';
import './site-footer.css';

export default function SiteFooter() {
  const footer = useRef<HTMLElement>(null);
  const word = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const element = footer.current;
    const wordmark = word.current;
    if (!element || !wordmark) return;
    const letters = Array.from(wordmark.querySelectorAll<HTMLElement>('.abq-footer-letter'));
    const canvas = document.createElement('canvas');
    const measure = canvas.getContext('2d');
    let disposed = false;
    let refreshFrame = 0;
    let previousSize = '';
    const fit = () => {
      if (!measure || disposed) return;
      measure.font = '900 100px "ABQ Footer Inter"';
      const widths = letters.map(letter => measure.measureText(letter.textContent || '').width);
      const total = widths.reduce((sum, width) => sum + width, 0);
      const widthSize = wordmark.clientWidth / total * 100;
      // Preserve the font's proportions and leave room for the legal links.
      const heightSize = Math.max(100, (innerHeight - 150) / 1.08);
      const size = Math.min(widthSize * .96, heightSize);
      const signature = wordmark.clientWidth + ':' + size.toFixed(2);
      if (signature === previousSize) return;
      previousSize = signature;
      wordmark.style.setProperty('--footer-name-size', size + 'px');
      
      // Reserve each glyph's heaviest width so hovering cannot crop its edges.
      letters.forEach((letter, index) => { letter.style.width = (widths[index] * size / 100) + 'px'; });
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); });
    };
    void document.fonts.load('400 100px "ABQ Footer Inter"').then(fit);
    const resize = new ResizeObserver(fit);
    resize.observe(wordmark);
    resize.observe(element.querySelector('.abq-footer-top')!);
    window.addEventListener('resize', fit);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(element.querySelector('.abq-footer-inner'), { y: 28 }, {
        y: 0, ease: 'none',
        scrollTrigger: { trigger: element, start: 'top bottom', end: 'top 70%', scrub: true },
      });
      gsap.fromTo(letters.map(letter => letter.firstElementChild), { yPercent: 108 }, {
        yPercent: 0, duration: 1.1, stagger: .075, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 95%', toggleActions: 'play none none reverse' },
      });
    });
    const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const move = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType === 'touch') return;
      const bounds = wordmark.getBoundingClientRect();
      letters.forEach(letter => {
        const rect = letter.getBoundingClientRect();
        const distance = Math.abs(event.clientX - rect.left - rect.width / 2);
        const weight = 100 + 800 * Math.exp(-Math.pow(distance / (bounds.width * .24), 2));
        gsap.to(letter, { '--letter-weight': weight, duration: .35, ease: 'power2.out', overwrite: true });
      });
    };
    const reset = () => gsap.to(letters, { '--letter-weight': 400, duration: .5, overwrite: true });
    wordmark.addEventListener('pointermove', move, { passive: true });
    wordmark.addEventListener('pointerleave', reset);
    return () => {
      disposed = true;
      resize.disconnect();
      cancelAnimationFrame(refreshFrame);
      window.removeEventListener('resize', fit);
      media.revert();
      gsap.killTweensOf(letters);
      wordmark.removeEventListener('pointermove', move);
      wordmark.removeEventListener('pointerleave', reset);
    };
  }, []);

  return (
    <footer ref={footer} className="abq-footer">
      <div className="abq-footer-inner">
      <div className="abq-footer-top">
        <div className="abq-footer-contact">
          <p className="abq-footer-label">Tell me what your website needs</p>
          <a className="abq-footer-email" href={`mailto:${profile.email}`}>
            <span>{profile.email}</span><span className="abq-footer-arrow"><ArrowRight size={22} /></span>
          </a>
          <div className="abq-footer-status"><span><i />Available for new projects</span><span>Working with clients worldwide</span></div>
        </div>
        <nav className="abq-footer-nav" aria-label="Footer site navigation">
          <p className="abq-footer-label">Site</p>
          <Link href="/works/">Works</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
        <nav className="abq-footer-nav" aria-label="Footer service navigation">
          <p className="abq-footer-label">Services</p>
          {services.map(service => <Link key={service.id} href={`/services/#${service.id}`}>{service.name}</Link>)}
        </nav>
        <nav className="abq-footer-nav" aria-label="Social profiles">
          <p className="abq-footer-label">Follow</p>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
      <div ref={word} className="abq-footer-wordmark" aria-label="Abdul Basit Qureshi">
        {'Basit'.split('').map((letter, index) => <span key={index} className="abq-footer-letter" aria-hidden="true"><span>{letter}</span></span>)}
      </div>
      <div className="abq-footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}. Full stack development &amp; web design.</span>
        <div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Back to top <ArrowUp size={14} /></button>
        </div>
      </div>
      </div>
    </footer>
  );
}
