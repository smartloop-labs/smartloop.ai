import { useEffect, useState } from 'react';

export type VisitorPlatform = 'macos' | 'linux' | 'windows' | 'unknown';

/**
 * The visitor's desktop platform, read from the browser once it has mounted.
 * Null on the server and on first paint, so the static HTML never guesses.
 * Phones and tablets are 'unknown': there is no build for them, though iOS
 * says "like Mac OS X" and Android says Linux.
 */
export default function useVisitorPlatform(): VisitorPlatform | null {
  const [platform, setPlatform] = useState<VisitorPlatform | null>(null);

  useEffect(() => {
    if (typeof navigator === 'undefined') return;

    const navPlatform = navigator.platform.toLowerCase();
    const userAgent = navigator.userAgent.toLowerCase();

    // iPadOS presents itself as a Mac; no real Mac has a touch screen.
    const isMobile =
      /android|iphone|ipad|ipod|mobile/.test(userAgent) ||
      (navPlatform.includes('mac') && navigator.maxTouchPoints > 1);

    if (isMobile) setPlatform('unknown');
    else if (navPlatform.includes('mac') || userAgent.includes('mac os')) setPlatform('macos');
    else if (navPlatform.includes('linux') || userAgent.includes('linux')) setPlatform('linux');
    else if (navPlatform.includes('win') || userAgent.includes('windows')) setPlatform('windows');
    else setPlatform('unknown');
  }, []);

  return platform;
}
