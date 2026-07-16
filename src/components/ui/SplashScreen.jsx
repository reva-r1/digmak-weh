import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/logo.jpeg';

/**
 * Splash Screen / Intro Screen
 * Timeline (per spec):
 *  0.0s  - background fades in
 *  0.3s  - logo scales 80% -> 100%
 *  1.0s  - soft glow / pulse animation
 *  2.5s  - logo remains centered (idle)
 *  3.0s  - entire splash fades out
 *  3.3s  - homepage fades in (handled by the caller, App.jsx)
 *
 * Disabled user interaction during splash, fully responsive, brand-gradient
 * background, SVG logo for crisp rendering at any size.
 */
export default function SplashScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-gradient"
          style={{ pointerEvents: 'none' }} // interaction disabled during splash
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, delay: 0, ease: 'easeInOut' }} // 0.0s background fade in
        >
          <motion.div
            className="flex flex-col items-center gap-3"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: [0.8, 1, 1.03, 1], // 0.3s scale up, 1.0s soft pulse, 2.5s settle
              opacity: 1,
            }}
            transition={{
              scale: { duration: 2.2, delay: 0.3, times: [0, 0.32, 0.68, 1], ease: 'easeInOut' },
              opacity: { duration: 0.5, delay: 0.3 },
            }}
          >
            <motion.div
              className="rounded-xl bg-white/95 px-6 py-5 shadow-soft-lg"
              animate={{ boxShadow: ['0 0 0px rgba(255,255,255,0)', '0 0 40px rgba(255,255,255,0.55)', '0 0 0px rgba(255,255,255,0)'] }}
              transition={{ duration: 1.6, delay: 1.0, ease: 'easeInOut' }}
            >
              <img src={logo} alt="THE DIGMAK" className="h-10 w-auto sm:h-12" />
            </motion.div>
            <p className="font-heading text-sm sm:text-base tracking-[0.2em] uppercase text-white/90">
              Building Digital Brands
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
