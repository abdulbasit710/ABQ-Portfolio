'use client';

import { useEffect, useRef } from 'react';

export default function RoundCursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ring.current;
    if (!element) return;
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const hide = () => {
      element.style.opacity = '0';
      document.documentElement.classList.remove('round-cursor-active');
    };
    const move = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType === 'touch' || document.documentElement.hasAttribute('data-portfolio-locked')) {
        hide();
        return;
      }
      document.documentElement.classList.add('round-cursor-active');
      element.style.opacity = '1';
      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const target = event.target as HTMLElement;
      element.classList.toggle('over-control', Boolean(target.closest('a,button,input,select,textarea,summary')));
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', hide);
    document.documentElement.addEventListener('pointerleave', hide);
    finePointer.addEventListener('change', hide);
    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', hide);
      document.documentElement.removeEventListener('pointerleave', hide);
      finePointer.removeEventListener('change', hide);
    };
  }, []);

  return <div ref={ring} className="round-cursor" aria-hidden="true"><span /></div>;
}
