import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Heart } from 'lucide-react';

const formatMilestoneDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const TimelineItem = ({ item, index, isInView }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.55 }}
      className={`relative flex items-start md:items-center gap-6 mb-12 flex-col ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Card */}
      <div className={`w-full md:w-[calc(50%-2rem)] flex ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
        <motion.div
          whileHover={{ y: -4 }}
          className={`w-full max-w-md bg-white/90 backdrop-blur-md border border-rose-100 rounded-3xl p-6 sm:p-7 romantic-shadow ${
            isEven ? 'md:text-right' : 'md:text-left'
          }`}
        >
          <div className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-rose-600 mb-2 ${
            isEven ? 'md:flex-row-reverse' : ''
          }`}>
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatMilestoneDate(item.date)}</span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2.5">
            {item.title}
          </h3>

          <p className="font-body text-sm sm:text-base text-slate-600 leading-relaxed">
            {item.description}
          </p>
        </motion.div>
      </div>

      {/* Center Node */}
      <div className="hidden md:flex items-center justify-center w-16 flex-shrink-0 relative z-10">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 border-4 border-white shadow-lg flex items-center justify-center text-white">
          <Heart className="w-4 h-4 fill-white" />
        </div>
      </div>

      {/* Spacer for alternating alignment */}
      <div className="hidden md:block md:w-[calc(50%-2rem)]" />
    </motion.div>
  );
};

const Timeline = ({ timeline = [] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  if (!timeline.length) return null;

  return (
    <section
      ref={ref}
      className="py-24 sm:py-32 px-4 relative overflow-hidden bg-gradient-to-b from-[#fbe7ec] via-[#fff5f7] to-[#fdf2f4]"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-rose-600 font-semibold block mb-3">
            Milestones
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-slate-900 mb-3">
            Our Journey Together
          </h2>
          <p className="font-editorial italic text-xl sm:text-2xl text-rose-800/75">
            Every chapter that brought us here
          </p>
        </motion.div>

        <div className="relative pl-6 md:pl-0">
          {/* Vertical Spine */}
          <div className="absolute left-1.5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-rose-200 via-rose-400 to-rose-200" />

          {timeline.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
