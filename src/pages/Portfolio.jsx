import { motion } from 'framer-motion';

export default function Portfolio() {
  return (
    <div className="w-full pt-32 pb-24 px-6 min-h-[80vh] flex flex-col items-center justify-center relative z-10">
      <div className="container mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our <span className="text-[var(--color-secondary)]">Portfolio</span></h1>
          <p className="text-xl text-[var(--color-text-secondary)]">
            Explore our recent projects and case studies.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-16 rounded-3xl inline-block max-w-2xl border-dashed border-2 border-white/20"
        >
          <div className="w-24 h-24 mx-auto bg-[var(--color-bg-dark)] rounded-full flex items-center justify-center mb-6 glow-box">
            <span className="text-3xl">🚀</span>
          </div>
          <h2 className="text-2xl font-bold mb-4">Case Studies Coming Soon</h2>
          <p className="text-[var(--color-text-secondary)]">
            We are currently compiling our best work. Check back soon to see how we've helped businesses transform their digital presence.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
