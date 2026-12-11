'use client';

import { useEffect, useRef } from 'react';
import { profile } from '../content';

export default function HeroPortrait() {
  const portrait = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = portrait.current;
    const stage = image?.parentElement;
    if (!image || !stage) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    const reset = () => {
      image.style.transform = '';
    };
    const move = (event: PointerEvent) => {
      if (motion.matches || !pointer.matches || event.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) {
        reset();
        return;
      }
      image.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 3}deg) rotateY(${(x - 0.5) * 4}deg) rotate(${(x - 0.5) * 2}deg)`;
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', reset);
    document.documentElement.addEventListener('pointerleave', reset);
    motion.addEventListener('change', reset);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', reset);
      document.documentElement.removeEventListener('pointerleave', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <img ref={portrait} className="abq-original-portrait" src={profile.hero}
      width={1122} height={1402} alt="Abdul Basit Qureshi"
      fetchPriority="high" draggable={false} />
  );
}
