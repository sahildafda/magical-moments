import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const Loading = ({ label = 'Preparing Your Magical Moment...' }) => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#fff5f7] via-[#fdf2f4] to-[#fbe7ec] flex items-center justify-center z-50">
      <div className="text-center px-6">
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-xl shadow-rose-500/25"
        >
          <Heart className="w-9 h-9 text-white fill-white/90" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-3 rounded-full border border-dashed border-rose-300/80"
          />
          <Sparkles className="w-4 h-4 text-amber-400 absolute -top-1 -right-1" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-editorial italic text-2xl sm:text-3xl text-rose-800 mb-4"
        >
          {label}
        </motion.h2>

        <div className="flex gap-2 justify-center">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 bg-rose-500 rounded-full"
              animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 0.9, delay: i * 0.16, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loading;
