import { useCallback, useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { SignatureLogo } from './SignatureLogo';
import './SignatureSplash.css';

const SPLASH_STORAGE_KEY = 'soulbysachi_intro_seen';
const AUTO_DISMISS_DELAY_MS = 3850;
const EXIT_DURATION_MS = 650;

export function SignatureSplash() {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadySeen = window.sessionStorage.getItem(SPLASH_STORAGE_KEY) === '1';
    return reducedMotion || alreadySeen ? 'done' : 'visible';
  });

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(SPLASH_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    setPhase((current) => (current === 'visible' ? 'exiting' : current));
  }, []);

  useEffect(() => {
    if (phase !== 'visible') return;

    const timer = window.setTimeout(dismiss, AUTO_DISMISS_DELAY_MS);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [phase, dismiss]);

  useEffect(() => {
    if (phase !== 'exiting') return;
    const exitTimer = window.setTimeout(() => setPhase('done'), EXIT_DURATION_MS);
    return () => window.clearTimeout(exitTimer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`signature-splash ${phase === 'exiting' ? 'is-exiting' : ''}`}
      role="region"
      aria-label="Gallery entrance"
    >
      <div className="signature-splash__center">
        <SignatureLogo alt={siteConfig.brand.name} />
        <p className="signature-splash__subtitle">
          {siteConfig.brand.signatureLine}
        </p>
      </div>

      <button
        type="button"
        className="signature-splash__skip"
        onClick={dismiss}
        aria-label="Skip opening signature"
      >
        Skip
      </button>
    </div>
  );
}
