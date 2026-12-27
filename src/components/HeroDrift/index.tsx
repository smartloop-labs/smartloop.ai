import { type ReactNode } from 'react';
import styles from '../../pages/home.module.css';

// The models Docent runs, as listed in docs/supported-models.md (local, then
// cloud). They drift past beside the hero headline on the home page. Update
// with that page after `npm run update-models`.
export const LOCAL_MODELS = ['Qwen4 35B-A3B', 'Qwen3 Coder 30B', 'Inkling 2 Mini', 'Gemma 4 12B', 'Gemma 4 E4B', 'Qwen3.5 4B', 'Ministral 3 3B', 'Qwen2-VL 2B', 'Gemma 4 E2B', 'Qwen3.5 2B'];
export const CLOUD_MODELS = ['Qwen3.8 27B', 'GLM 5.3', 'MiniMax M3', 'Qwen4 Max'];
export const MODELS = [...LOCAL_MODELS, ...CLOUD_MODELS];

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
 * Every model we run, drifting past beside the home page's headline in three
 * rows; wide screens only.
 */
export default function HeroDrift(): ReactNode {
  return (
    <div className={styles.heroDrift} aria-hidden="true">
      <Marquee items={MODELS.slice(7).reverse()} reverse slow />
      <Marquee items={MODELS.slice(0, 7).reverse()} />
      <Marquee items={MODELS.filter((_, i) => i % 2 === 1)} reverse slow />
    </div>
  );
}
