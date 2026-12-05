import { useEffect } from 'react';

const TARGETS = 'button, a';
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const smoothstep = (start: number, end: number, value: number) => {
  const ratio = clamp((value - start) / (end - start), 0, 1);
  return ratio * ratio * (3 - 2 * ratio);
};

type SpringState = { x: number; y: number; tiltX: number; tiltY: number; vx: number; vy: number; vTiltX: number; vTiltY: number };

/** Adds a restrained cursor magnet to buttons and button-like links. */
export function useMagneticButtons() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(element => {
      const inHeader = Boolean(element.closest('.topbar'));
      const isCallNow = element.matches('.header-call, .mobile-call');
      if (inHeader && !isCallNow) return false;
      if (element.closest('.menu-section')) return false;
      if (element.matches('.brand, .footer-logo, .contact-call-number, .footer-location-copy a, .footer-bottom a')) return false;
      return true;
    });
    const states = new Map<HTMLElement, SpringState>(elements.map(element => [element, {
      x: 0, y: 0, tiltX: 0, tiltY: 0, vx: 0, vy: 0, vTiltX: 0, vTiltY: 0
    }]));
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let previousTime = 0;

    const requestFrame = () => {
      if (!frame) frame = requestAnimationFrame(animate);
    };

    function animate(time: number) {
      frame = 0;
      const delta = previousTime ? Math.min((time - previousTime) / 1000, 1 / 30) : 1 / 60;
      previousTime = time;
      let moving = false;

      for (const [element, state] of states) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2 - state.x;
        const centerY = rect.top + rect.height / 2 - state.y;
        const dx = pointer ? pointer.x - centerX : 0;
        const dy = pointer ? pointer.y - centerY : 0;
        const outsideX = Math.max(0, Math.abs(dx) - rect.width / 2);
        const outsideY = Math.max(0, Math.abs(dy) - rect.height / 2);
        const outside = Math.hypot(outsideX, outsideY);
        const padding = 100;
        const engaged = Boolean(pointer) && outside <= padding;
        const pull = engaged ? 1 - smoothstep(padding * 0.5, padding, outside) : 0;
        const targetX = engaged ? clamp(dx * 0.5 * pull, -14, 14) : 0;
        const targetY = engaged ? clamp(dy * 0.5 * pull, -14, 14) : 0;
        const tiltX = engaged ? -clamp(dy / Math.max(rect.height / 2, 1), -1, 1) * 2 * pull : 0;
        const tiltY = engaged ? clamp(dx / Math.max(rect.width / 2, 1), -1, 1) * 2 * pull : 0;

        const steps = Math.ceil(delta / (1 / 120));
        for (let step = 0; step < steps; step++) {
          const dt = delta / steps;
          const integrate = (value: number, velocity: number, target: number) => {
            const force = 200 * (target - value) - 35 * velocity;
            velocity += force * dt;
            value += velocity * dt;
            return [value, velocity] as const;
          };
          [state.x, state.vx] = integrate(state.x, state.vx, targetX);
          [state.y, state.vy] = integrate(state.y, state.vy, targetY);
          [state.tiltX, state.vTiltX] = integrate(state.tiltX, state.vTiltX, tiltX);
          [state.tiltY, state.vTiltY] = integrate(state.tiltY, state.vTiltY, tiltY);
        }

        const settled = Math.abs(targetX - state.x) < 0.05 && Math.abs(targetY - state.y) < 0.05 &&
          Math.abs(tiltX - state.tiltX) < 0.01 && Math.abs(tiltY - state.tiltY) < 0.01 &&
          Math.abs(state.vx) < 0.05 && Math.abs(state.vy) < 0.05 && Math.abs(state.vTiltX) < 0.01 && Math.abs(state.vTiltY) < 0.01;

        if (settled) {
          state.x = targetX; state.y = targetY; state.tiltX = tiltX; state.tiltY = tiltY;
          state.vx = 0; state.vy = 0; state.vTiltX = 0; state.vTiltY = 0;
          if (!engaged) element.style.transform = '';
          else element.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) perspective(800px) rotateX(${state.tiltX.toFixed(2)}deg) rotateY(${state.tiltY.toFixed(2)}deg)`;
        } else {
          moving = true;
          element.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) perspective(800px) rotateX(${state.tiltX.toFixed(2)}deg) rotateY(${state.tiltY.toFixed(2)}deg)`;
        }
      }

      if (moving) requestFrame();
      else previousTime = 0;
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      requestFrame();
    };
    const onPointerLeave = () => { pointer = null; requestFrame(); };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    window.addEventListener('scroll', requestFrame, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      window.removeEventListener('scroll', requestFrame);
      if (frame) cancelAnimationFrame(frame);
      for (const element of states.keys()) element.style.transform = '';
    };
  }, []);
}
