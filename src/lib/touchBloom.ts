/**
 * Enables desktop-style hover color blooming on mobile touchscreens
 * whenever a user touches OR slides a finger across any photo/card while scrolling.
 */
export function initTouchBloom(): () => void {
  let activeEl: Element | null = null;
  let fadeTimer: number | null = null;

  const clearActive = (delayMs = 0) => {
    if (fadeTimer !== null) {
      window.clearTimeout(fadeTimer);
      fadeTimer = null;
    }
    const elToClear = activeEl;
    if (!elToClear) return;

    if (delayMs > 0) {
      fadeTimer = window.setTimeout(() => {
        elToClear.classList.remove('is-touched');
        if (activeEl === elToClear) activeEl = null;
        fadeTimer = null;
      }, delayMs);
    } else {
      elToClear.classList.remove('is-touched');
      activeEl = null;
    }
  };

  const findTarget = (x: number, y: number): Element | null => {
    const raw = document.elementFromPoint(x, y);
    if (!raw) return null;
    return raw.closest('[data-photo-card]') || (raw.classList.contains('photo-bloom') ? raw : null);
  };

  const activateAt = (x: number, y: number) => {
    const target = findTarget(x, y);
    if (target === activeEl) {
      if (fadeTimer !== null) {
        window.clearTimeout(fadeTimer);
        fadeTimer = null;
      }
      return;
    }
    clearActive(0);
    if (target) {
      target.classList.add('is-touched');
      activeEl = target;
    }
  };

  const onTouchStart = (e: TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    activateAt(touch.clientX, touch.clientY);
  };

  const onTouchMove = (e: TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    activateAt(touch.clientX, touch.clientY);
  };

  const onTouchEnd = () => {
    // Keep the photo in color briefly after finger lifts so the transition feels intentional
    clearActive(450);
  };

  document.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('touchmove', onTouchMove, { passive: true });
  document.addEventListener('touchend', onTouchEnd, { passive: true });
  document.addEventListener('touchcancel', onTouchEnd, { passive: true });

  return () => {
    clearActive(0);
    document.removeEventListener('touchstart', onTouchStart);
    document.removeEventListener('touchmove', onTouchMove);
    document.removeEventListener('touchend', onTouchEnd);
    document.removeEventListener('touchcancel', onTouchEnd);
  };
}
