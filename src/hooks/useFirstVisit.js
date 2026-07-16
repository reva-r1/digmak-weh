import { useState, useEffect } from 'react';

const SESSION_KEY = 'digmak_splash_shown';

/**
 * Per the spec's "Optional Enhancement":
 * - Splash plays once per browser session (sessionStorage, not localStorage).
 * - Navigating between routes never replays it.
 * - A refresh within the same session does not replay it either.
 * - A brand-new session (new tab / browser reopened) shows it again.
 */
export default function useFirstVisit() {
  const [isFirstVisit, setIsFirstVisit] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });

  useEffect(() => {
    if (isFirstVisit) {
      sessionStorage.setItem(SESSION_KEY, 'true');
    }
  }, [isFirstVisit]);

  const markSplashComplete = () => setIsFirstVisit(false);

  return { isFirstVisit, markSplashComplete };
}
