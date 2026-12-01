import { PHONE_QUERY } from '../lib/phoneQuery';

// Lets a drawing appear inside its own frame: plays once when the work is in view,
// and can be scrubbed by hand between the photograph and the drawing.

/** Recordings wait for a visitor's own action when motion or data should be saved. */
export function prefersStill(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || connection?.saveData === true;
}

function initDrawnWork(root: HTMLElement): void {
  const video = root.querySelector('video');
  const controls = root.querySelector<HTMLElement>('[data-drawn-controls]');
  const toggle = root.querySelector<HTMLButtonElement>('[data-drawn-toggle]');
  const range = root.querySelector('input');
  if (!video || !controls || !toggle || !range) return;

  const still = prefersStill();
  const playLabel = toggle.getAttribute('aria-label') ?? 'Play';
  let hasPlayed = false;
  let pausedOffscreen = false;
  let wanted: number | null = null;
  let frame = 0;
  controls.hidden = false;

  const load = () => {
    if (video.src) return;
    const { src = '', srcPhone = src } = video.dataset;
    video.src = window.matchMedia(PHONE_QUERY).matches ? srcPhone : src;
    video.preload = 'auto';
    video.load();
  };
  const showProgress = (value: number) => {
    range.value = String(Math.round(value * 1000));
    range.setAttribute(
      'aria-valuetext',
      value <= 0 ? 'Original photograph' : value >= 1 ? 'Finished drawing' : `${Math.round(value * 100)}% drawn`,
    );
  };
  const showFinished = () => {
    root.classList.remove('is-drawing');
    showProgress(1);
  };
  const follow = () => {
    if (video.paused) return;
    if (video.duration) showProgress(video.currentTime / video.duration);
    // The finished work stays visible until the recording really moves, so a slow start is never a black frame.
    if (video.currentTime > 0.04 && video.readyState >= 2) root.classList.add('is-drawing');
    frame = requestAnimationFrame(follow);
  };
  const play = async () => {
    load();
    wanted = null;
    hasPlayed = true;
    pausedOffscreen = false;
    video.playbackRate = Number(root.dataset.drawnRate) || 1;
    if (!root.classList.contains('is-drawing') || video.ended) video.currentTime = 0;
    try {
      await video.play();
    } catch {
      // Autoplay was refused (for example in low-power mode). Keep whatever is on screen; the button still works.
    }
  };
  // Seeks one at a time, so a fast drag never queues dozens of them.
  const seek = () => {
    if (wanted === null || video.seeking || !video.duration) return;
    const time = wanted * video.duration;
    wanted = null;
    video.currentTime = Math.min(time, video.duration - 0.05);
  };

  video.addEventListener('playing', () => {
    root.classList.add('is-playing');
    toggle.setAttribute('aria-label', 'Pause the drawing process');
    cancelAnimationFrame(frame);
    follow();
  });
  video.addEventListener('pause', () => {
    root.classList.remove('is-playing');
    toggle.setAttribute('aria-label', playLabel);
  });
  video.addEventListener('ended', showFinished);
  video.addEventListener('loadedmetadata', seek);
  video.addEventListener('seeked', () => {
    if (Number(range.value) < 1000) root.classList.add('is-drawing');
    seek();
  });

  toggle.addEventListener('click', () => {
    if (video.paused) void play();
    else {
      video.pause();
      pausedOffscreen = false;
    }
  });
  range.addEventListener('input', () => {
    load();
    hasPlayed = true;
    pausedOffscreen = false;
    video.pause();
    const value = Number(range.value) / 1000;
    showProgress(value);
    if (value >= 1) {
      wanted = null;
      root.classList.remove('is-drawing');
      return;
    }
    wanted = value;
    seek();
  });

  if (still) return;

  new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    load();
    observer.disconnect();
  }, { rootMargin: '400px' }).observe(root);

  new IntersectionObserver((entries) => {
    const inView = entries[entries.length - 1].isIntersecting;
    if (inView && (!hasPlayed || pausedOffscreen)) void play();
    else if (!inView && !video.paused) {
      video.pause();
      pausedOffscreen = true;
    }
  }, { threshold: 0.6 }).observe(root.querySelector('.drawn-stage') ?? root);
}

export function initDrawnWorks(): void {
  document.querySelectorAll<HTMLElement>('[data-drawn]:not([data-drawn-ready])').forEach((root) => {
    root.dataset.drawnReady = '1';
    initDrawnWork(root);
  });
}
