import { type ReactNode } from 'react';
import styles from '../../pages/home.module.css';

// The models Docent runs, as listed in docs/supported-models.md (local, then
// cloud), and the machines we fit them to. They drift past either side of the
// hero headline on the home and Studio pages. Update with that page after
// `npm run update-models`.
export const LOCAL_MODELS = ['Qwen4 35B-A3B', 'Qwen3 Coder 30B', 'Inkling 2 Mini', 'Gemma 4 12B', 'Gemma 4 E4B', 'Qwen3.5 4B', 'Ministral 3 3B', 'Qwen2-VL 2B', 'Gemma 4 E2B', 'Qwen3.5 2B'];
export const CLOUD_MODELS = ['Qwen3.8 27B', 'GLM 5.3', 'MiniMax M3', 'Qwen4 Max'];
export const MODELS = [...LOCAL_MODELS, ...CLOUD_MODELS];
export const HARDWARE = ['Apple Silicon', 'NVIDIA', 'AMD', 'Intel', 'Integrated graphics', 'Windows 11', 'Linux', 'macOS'];

export function Marquee({ items, reverse = false, slow = false }: { items: string[]; reverse?: boolean; slow?: boolean }): ReactNode {
  // Two copies of the row, translated by half: the seam is invisible.
  const row = [...items, ...items];
  return (
    <div className={styles.marquee}>
      <div className={`${styles.marqueeTrack} ${reverse ? styles.marqueeReverse : ''} ${slow ? styles.marqueeSlow : ''}`}>
        {row.map((item, i) => (
          <span key={i} className={styles.chip}>{item}</span>
        ))}
      </div>
    </div>
  );
}

/**
 * Model and hardware names drifting past both sides of the hero; wide screens
 * only. `compact` keeps three rows a side of model names only (the home page,
 * where the copy should dominate): every model we run on each side, in a
 * different order on the right. The full three rows, with hardware, stay on the Studio page.
 */
export default function HeroDrift({ compact = false }: { compact?: boolean }): ReactNode {
  if (compact) {
    return (
      <>
        <div className={`${styles.heroDrift} ${styles.heroDriftLeft}`} aria-hidden="true">
          <Marquee items={MODELS.slice(0, 7)} slow />
          <Marquee items={MODELS.slice(7)} reverse />
          <Marquee items={MODELS.filter((_, i) => i % 2 === 0)} slow />
        </div>
        <div className={`${styles.heroDrift} ${styles.heroDriftRight}`} aria-hidden="true">
          <Marquee items={MODELS.slice(7).reverse()} reverse slow />
          <Marquee items={MODELS.slice(0, 7).reverse()} />
          <Marquee items={MODELS.filter((_, i) => i % 2 === 1)} reverse slow />
        </div>
      </>
    );
  }
  return (
    <>
      <div className={`${styles.heroDrift} ${styles.heroDriftLeft}`} aria-hidden="true">
        <Marquee items={MODELS} />
        <Marquee items={HARDWARE} reverse slow />
        <Marquee items={[...MODELS].reverse()} />
      </div>
      <div className={`${styles.heroDrift} ${styles.heroDriftRight}`} aria-hidden="true">
        <Marquee items={HARDWARE} reverse />
        <Marquee items={MODELS} slow />
        <Marquee items={[...HARDWARE].reverse()} reverse />
      </div>
    </>
  );
}
