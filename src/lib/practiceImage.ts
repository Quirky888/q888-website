import images from '../data/practiceImages.json';
import type { PracticeImageId } from '../data/selectedPractice';

interface PracticeMedia { src: string; width: number; height: number; small?: number; }

/** Attributes for an artwork image, with a lighter copy for phones where one exists (`small` is its width). */
export function practiceImage(id: PracticeImageId) {
  const { small, ...media }: PracticeMedia = images[id];
  if (!small) return media;
  // CHOICE: a third of the copy's real width, so even 3x phone screens choose the light file.
  // The same phone sizes as PHONE_QUERY.
  const phoneSize = `${Math.round(small / 3)}px`;
  return {
    ...media,
    srcset: `${media.src.replace('/practice/', '/practice/m/')} ${small}w, ${media.src} ${media.width}w`,
    sizes: `(max-width: 767px) ${phoneSize}, (max-height: 520px) ${phoneSize}, ${media.width}px`,
  };
}
