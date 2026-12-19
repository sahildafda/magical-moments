import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Gift, Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const Surprise = ({ boyName, girlName, surpriseHeading, surpriseMessage }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const [showSurprise, setShowSurprise] = useState(false);

  const triggerSurprise = () => {
    setShowSurprise(true);

    const colors = ['#e11d48', '#fb7185', '#f59e0b', '#f43f5e', '#ffffff'];
    confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 55, angle: 60, spread: 65, origin: { x: 0, y: 0.65 }, colors });
      confetti({ particleCount: 55, angle: 120, spread: 65, origin: { x: 1, y: 0.65 }, colors });
    }, 300);
  };

  return (
    <section
      ref={ref}
      className="py-24 sm:py-32 px-4 relative overflow-hidden bg-gradient-to-b from-[#fdf2f4] to-[#fbe7ec]"
    >
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-rose-600 font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Finale</span>
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-slate-900 mb-4">
            One More Thing...
          </h2>
          <p className="font-editorial italic text-xl sm:text-2xl text-rose-800/75 mb-10">
            Tap below to reveal a final note from the heart
          </p>

          {!showSurprise && (
            <motion.button
              onClick={triggerSurprise}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white font-semibold text-lg rounded-full shadow-xl shadow-rose-500/30 transition"
            >
              <Gift className="w-5 h-5" />
              <span>Unwrap Final Surprise</span>
            </motion.button>
          )}
        </motion.div>

        <AnimatePresence>
          {showSurprise && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', bounce: 0.35, duration: 0.7 }}
              className="mt-10 bg-[#fffdf9] border border-rose-200 rounded-[2rem] p-10 sm:p-14 romantic-shadow"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-lg">
                <Heart className="w-8 h-8 fill-white" />
              </div>

              <h3 className="font-display text-4xl sm:text-5xl font-bold gradient-text mb-4">
                {surpriseHeading || 'I Love You Forever!'}
              </h3>

              <p className="font-editorial italic text-2xl sm:text-3xl text-rose-700 mb-4">
                {surpriseMessage || `${girlName}, you mean the entire world to me.`}
              </p>

              <p className="font-body text-sm uppercase tracking-[0.2em] text-slate-500">
                Forever &amp; Always
              </p>

              <p className="font-script text-4xl text-rose-600 mt-6">
                — {boyName}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Surprise;
