import { useEffect, useRef, useState } from 'react';

/**
 * A minimal ring cursor that expands over interactive elements.
 * Desktop pointers only; disabled for touch devices and reduced motion.
 */
export default function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    document.documentElement.classList.add('has-ring');

    const onMove = (event: PointerEvent) => {
      const ring = ringRef.current;
      if (!ring) return;

      ring.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      setVisible(true);

      const target = event.target as Element | null;
      setActive(
        Boolean(
          target?.closest(
            'a, button, [data-cursor="expand"], [role="button"], label, .cell',
          ),
        ),
      );
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('has-ring');
    };
  }, []);

  return (
    <div
      ref={ringRef}
      className={`cursor-ring${active ? ' is-active' : ''}${visible ? ' is-visible' : ''}`}
      aria-hidden="true"
    >
      <span className="cursor-ring__dot" />
    </div>
  );
}
