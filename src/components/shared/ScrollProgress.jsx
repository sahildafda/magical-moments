import { motion, useScroll, useSpring } from 'framer-motion';

const GRADIENTS = {
  romantic: 'from-rose-500 via-pink-500 to-amber-400',
  wedding: 'from-[#8b5831] via-[#c28a4d] to-[#163b31]',
  birthday: 'from-amber-400 via-rose-500 to-purple-500',
  party: 'from-fuchsia-500 via-amber-400 to-cyan-400',
};

const ScrollProgress = ({ theme = 'romantic' }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className={`fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r ${
        GRADIENTS[theme] || GRADIENTS.romantic
      } pointer-events-none`}
    />
  );
};

export default ScrollProgress;
