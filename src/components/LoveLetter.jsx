import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote, Feather } from 'lucide-react';

const LoveLetter = ({ title, message, senderName }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <section
      ref={ref}
      className="py-24 sm:py-32 px-4 relative overflow-hidden bg-gradient-to-b from-[#fbe7ed] via-[#fff6f8] to-[#fdf2f4]"
    >
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto relative z-10"
      >
        <div className="relative bg-[#fffdf9] border border-rose-200/70 rounded-[2rem] p-8 sm:p-14 lg:p-16 romantic-shadow paper-texture">
          {/* Corner editorial accents */}
          <div className="absolute top-5 left-5 w-10 h-10 border-t-2 border-l-2 border-rose-300/70 rounded-tl-xl pointer-events-none" />
          <div className="absolute top-5 right-5 w-10 h-10 border-t-2 border-r-2 border-rose-300/70 rounded-tr-xl pointer-events-none" />
          <div className="absolute bottom-5 left-5 w-10 h-10 border-b-2 border-l-2 border-rose-300/70 rounded-bl-xl pointer-events-none" />
          <div className="absolute bottom-5 right-5 w-10 h-10 border-b-2 border-r-2 border-rose-300/70 rounded-br-xl pointer-events-none" />

          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-500">
              <Feather className="w-5 h-5" />
            </div>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold text-center text-slate-900 mb-6 leading-tight">
            {title}
          </h2>

          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mb-10" />

          <div className="relative">
            <Quote className="w-8 h-8 text-rose-200 absolute -top-4 -left-2 pointer-events-none" />
            <p className="font-editorial text-xl sm:text-2xl text-slate-700 leading-relaxed text-center whitespace-pre-line px-2 sm:px-6">
              {message}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-12 pt-8 border-t border-rose-100 text-center"
          >
            <p className="font-script text-4xl text-rose-600">
              With All My Love{senderName ? `, ${senderName}` : ''}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default LoveLetter;
