import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AppRoutes from './routes/AppRoutes.jsx';
import SplashScreen from './components/ui/SplashScreen.jsx';
import useFirstVisit from './hooks/useFirstVisit.js';

const SPLASH_DURATION = 3000; // 3.0s: exit begins
const HOMEPAGE_FADE_IN_DELAY = 300; // homepage fades in ~0.3s after splash starts exiting (total ~3.3s)

export default function App() {
  const { isFirstVisit, markSplashComplete } = useFirstVisit();
  const [showSplash, setShowSplash] = useState(isFirstVisit);
  const [contentVisible, setContentVisible] = useState(!isFirstVisit);

  useEffect(() => {
    if (!isFirstVisit) return;

    const hideSplashTimer = setTimeout(() => {
      setShowSplash(false); // triggers splash fade-out at 3.0s
      markSplashComplete();
    }, SPLASH_DURATION);

    const showContentTimer = setTimeout(() => {
      setContentVisible(true); // homepage fades in at ~3.3s
    }, SPLASH_DURATION + HOMEPAGE_FADE_IN_DELAY);

    return () => {
      clearTimeout(hideSplashTimer);
      clearTimeout(showContentTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFirstVisit]);

  return (
    <>
      <SplashScreen visible={showSplash} />
      <motion.div
        initial={false}
        animate={{ opacity: contentVisible ? 1 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        <AppRoutes />
      </motion.div>
    </>
  );
}
