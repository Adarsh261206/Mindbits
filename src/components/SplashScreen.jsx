import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide the splash screen after 3.5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#050810]"
        >
          {/* Attractive Animated Background */}
          <div className="absolute inset-0 z-0">
            {/* Subtle animated grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>

            {/* Glowing Orbs */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-secondary)]/20 rounded-full blur-[120px]"
            ></motion.div>
          </div>

          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center"
          >
            <motion.img
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              src="/mind-logo.jpeg"
              alt="Mindbits Logo"
              className="w-28 h-28 md:w-36 md:h-36 object-contain mb-8 drop-shadow-[0_0_15px_rgba(0,102,204,0.5)]"
            />

            {/* Shine Text Effect */}
            <div className="relative inline-block overflow-hidden pb-2">
              <h1
                style={{ fontFamily: "'Orbitron', sans-serif" }}
                className="text-5xl md:text-7xl font-bold text-white tracking-widest drop-shadow-lg"
              >
                MINDBITS
              </h1>
              {/* The Shine Element */}
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 0.2,
                  duration: 1.5,
                  ease: "easeInOut"
                }}
                className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg]"
                style={{ mixBlendMode: 'overlay' }}
              />
              {/* Secondary Blue Shine */}
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 0.2,
                  duration: 1.5,
                  ease: "easeInOut"
                }}
                className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-[#0066cc]/80 to-transparent skew-x-[-20deg]"
                style={{ mixBlendMode: 'screen' }}
              />
            </div>

            <motion.h3
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
              className="text-2xl md:text-3xl font-bold text-[#0099ff] mt-4 uppercase drop-shadow-[0_0_8px_rgba(0,153,255,0.8)]"
            >
              Technologies
            </motion.h3>

            <motion.h4
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
              className="text-lg md:text-xl font-semibold text-gray-400 mt-3 tracking-[0.2em]"
            >
              (PTY) LTD
            </motion.h4>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
