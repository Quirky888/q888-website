import { prefersStill } from './drawnWork';

// First screen of Selected Practice: scrolling moves through frames of the recorded drawing.
// The page scrolls normally; a sticky frame only stays in view while the drawing grows.

/** Every 8th frame first, then the gaps, so a fast scroll always has something close to show. */
function loadOrder(count: number): number[] {
  const order = new Set<number>([count - 1]);
  for (const step of [8, 4, 2, 1]) for (let i = 0; i < count; i += step) order.add(i);
  return [...order];
}

export function initDrawingHero(): void {
  const hero = document.querySelector<HTMLElement>('[data-drawing-hero]');
  const canvas = hero?.querySelector('canvas');
  const context = canvas?.getContext('2d');
  if (!hero || !canvas || !context || hero.dataset.ready) return;
  hero.dataset.ready = '1';
  if (prefersStill()) {
    hero.classList.remove('is-live');
    return;
  }

  const count = Number(hero.dataset.frames);
  const frames: (HTMLImageElement | undefined)[] = new Array(count);
  let shown = -1;
  let queued = false;

  const update = () => {
    queued = false;
    const span = hero.offsetHeight - window.innerHeight;
    const scrolled = -hero.getBoundingClientRect().top;
    // Finished at 85% of the pinned distance, leaving a moment with the whole drawing.
    const progress = span > 0 ? Math.min(1, Math.max(0, scrolled / (span * 0.85))) : 1;
    hero.style.setProperty('--p', progress.toFixed(4));
    hero.classList.toggle('is-finished', progress >= 0.98);

    const target = Math.round(progress * (count - 1));
    let nearest = -1;
    for (let i = 0; i < count; i++) {
      if (frames[i] && (nearest < 0 || Math.abs(i - target) < Math.abs(nearest - target))) nearest = i;
    }
    if (nearest < 0 || nearest === shown) return;
    shown = nearest;
    context.drawImage(frames[nearest]!, 0, 0, canvas.width, canvas.height);
  };
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  const queue = loadOrder(count);
  const loadNext = () => {
    const index = queue.shift();
    if (index === undefined) return;
    const image = new Image();
    image.onload = () => {
      frames[index] = image;
      request();
      loadNext();
    };
    image.onerror = loadNext;
    image.src = `${hero.dataset.frameBase}${String(index).padStart(2, '0')}.webp`;
  };
  // Four downloads at a time keep the rest of the page responsive.
  for (let i = 0; i < 4; i++) loadNext();

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}
