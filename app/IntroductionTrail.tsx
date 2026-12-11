'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { projects } from '../content';
import './introduction-trail.css';

export default function IntroductionTrail({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const title = root.querySelector<HTMLHeadingElement>('h2')!;
      let shineReset: gsap.core.Tween | undefined;
      const images = Array.from(root.querySelectorAll<HTMLImageElement>('.intro-trail-image'));
      let last: { x: number; y: number } | null = null;
      let next = 0;
      let layer = 0;
      const move = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        const bounds = root.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        // Keep controls and the explanatory columns unobstructed.
        const heading = title.getBoundingClientRect();
        if (event.clientY > heading.bottom + 45) return;
        title.classList.add('intro-crystal-active');
        gsap.to(title, {
          '--shine-x': (event.clientX - heading.left) + 'px',
          '--shine-y': (event.clientY - heading.top) + 'px',
          duration: .2, ease: 'power2.out', overwrite: 'auto',
        });
        shineReset?.kill();
        shineReset = gsap.delayedCall(1.45, () => title.classList.remove('intro-crystal-active'));
        if (last && Math.hypot(x - last.x, y - last.y) < 75) return;
        const image = images[next++ % images.length];
        const dx = last ? x - last.x : 0;
        const dy = last ? y - last.y : 0;
        last = { x, y };
        gsap.killTweensOf(image);
        gsap.set(image, {
          x: x - Math.max(-32, Math.min(32, dx * .15)),
          y: y - Math.max(-24, Math.min(24, dy * .15)),
          xPercent: -50, yPercent: -50,
          scale: .75, opacity: 0,
          rotation: ((next * 7) % 19) - 9,
          zIndex: ++layer,
        });
        gsap.timeline()
          .to(image, { x, y, opacity: 1, scale: 1, duration: .35, ease: 'power3.out' })
          .to(image, { y: y + 34, opacity: 0, scale: .9, duration: .55, ease: 'power2.in' }, 1);
      };
      const leave = () => { last = null; };
      root.addEventListener('pointermove', move, { passive: true });
      root.addEventListener('pointerleave', leave);
      return () => {
        root.removeEventListener('pointermove', move);
        root.removeEventListener('pointerleave', leave);
        gsap.killTweensOf(images);
        gsap.killTweensOf(title);
        shineReset?.kill();
        title.classList.remove('intro-crystal-active');
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={section} className="intro section-space intro-with-trail">
      <div className="intro-shadow-pattern" aria-hidden="true" />
      <div className="intro-trail" aria-hidden="true">
        {projects.map(project => (
          <img key={project.slug} className="intro-trail-image"
            src={`/projects/${project.slug}-desktop.webp`}
            width={1440} height={960} alt="" loading="lazy" />
        ))}
      </div>
      {children}
    </section>
  );
}
