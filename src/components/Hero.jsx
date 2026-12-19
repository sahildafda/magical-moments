import { motion } from 'framer-motion';
import { Heart, ArrowDown, Sparkles } from 'lucide-react';
import CountdownTimer from './shared/CountdownTimer';

const Hero = ({ boyName, girlName, title, eventDate, coverPhoto, onOpenSurprise }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#fff5f7] via-[#fdf2f5] to-[#fbe7ed] px-4 py-20">
      {/* Soft radial ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[520px] h-[520px] bg-rose-300/30 rounded-full blur-[120px]"
          animate={{ x: [0, 60, 0], y: [0, 35, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{ top: '-10%', left: '-5%' }}
        />
        <motion.div
          className="absolute w-[480px] h-[480px] bg-amber-200/30 rounded-full blur-[120px]"
          animate={{ x: [0, -60, 0], y: [0, -35, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          style={{ bottom: '-10%', right: '-5%' }}
        />
      </div>

      {/* Subtle framed botanical card */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-rose-200/80 text-rose-700 text-xs font-semibold uppercase tracking-[0.22em] shadow-sm mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Magical Moments Keepsake</span>
        </motion.div>

        {coverPhoto && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-8 rounded-full p-1.5 bg-gradient-to-tr from-rose-400 via-pink-300 to-amber-300 shadow-2xl"
          >
            <img
              src={coverPhoto}
              alt={`${boyName} and ${girlName}`}
              className="w-full h-full object-cover rounded-full border-4 border-white"
            />
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-slate-900 mb-5"
        >
          <span className="gradient-text">{boyName}</span>
          <span className="font-script text-rose-500 mx-3 sm:mx-5 font-normal text-6xl sm:text-8xl">
            &amp;
          </span>
          <span className="gradient-text">{girlName}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="font-editorial italic text-2xl sm:text-3xl text-rose-800/80 max-w-2xl mx-auto mb-10"
        >
          {title || 'A Love Story Worth Celebrating'}
        </motion.p>

        {eventDate && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mb-10"
          >
            <CountdownTimer targetDate={eventDate} theme="romantic" pastLabel="Celebrating Our Forever" />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            onClick={onOpenSurprise}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 px-9 py-4 bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 text-white font-semibold text-base sm:text-lg rounded-full shadow-xl shadow-rose-500/30 transition"
          >
            <Heart className="w-5 h-5 fill-white/80 group-hover:scale-110 transition-transform" />
            <span>Open Our Story</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-rose-400/80"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <div className="w-5 h-9 border border-rose-300 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-rose-400 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
