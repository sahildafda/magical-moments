import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Lock, Delete, HeartHandshake, Sparkles } from 'lucide-react';

const LoveLock = ({ correctCode, onUnlock, coupleNames }) => {
  const [code, setCode] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const submitDigit = useCallback(
    (num) => {
      if (code.length >= 4 || errorShake) return;
      const newCode = code + num;
      setCode(newCode);
      setErrorMsg('');

      if (newCode.length === 4) {
        setTimeout(() => {
          if (newCode === String(correctCode)) {
            onUnlock();
          } else {
            setErrorShake(true);
            setErrorMsg('That passcode did not match. Try again.');
            setTimeout(() => {
              setErrorShake(false);
              setCode('');
            }, 650);
          }
        }, 220);
      }
    },
    [code, correctCode, onUnlock, errorShake]
  );

  const handleDelete = useCallback(() => {
    setCode((prev) => prev.slice(0, -1));
    setErrorMsg('');
  }, []);

  // Keyboard support for desktop convenience
  useEffect(() => {
    const onKeyDown = (e) => {
      if (/^[0-9]$/.test(e.key)) submitDigit(e.key);
      if (e.key === 'Backspace') handleDelete();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitDigit, handleDelete]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_top,_#4c0519,_#1e0a16_60%,_#0f0710)] px-4 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-rose-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 right-10 w-[350px] h-[350px] rounded-full bg-amber-500/10 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={errorShake ? { x: [-10, 10, -8, 8, 0] } : { scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: errorShake ? 0.45 : 0.6 }}
        className="relative z-10 bg-white/10 backdrop-blur-2xl border border-white/15 p-8 sm:p-10 rounded-[2rem] text-center max-w-sm w-full shadow-2xl"
      >
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 p-[1px] shadow-lg shadow-rose-500/25">
          <div className="w-full h-full rounded-2xl bg-[#270915] flex items-center justify-center">
            <Lock className="w-7 h-7 text-rose-200" />
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-rose-200/75 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Private Keepsake</span>
        </div>

        <h2 className="font-display text-3xl font-bold text-white mb-2">
          Enter Secret Code
        </h2>

        <p className="text-sm text-rose-100/70 mb-7">
          {coupleNames
            ? `Unlock the private celebration crafted for ${coupleNames}.`
            : 'Enter the 4-digit passcode to open this surprise.'}
        </p>

        {/* PIN Indicators */}
        <div className="flex justify-center gap-4 mb-4">
          {[0, 1, 2, 3].map((i) => {
            const filled = i < code.length;
            return (
              <motion.div
                key={i}
                animate={filled ? { scale: [1, 1.2, 1] } : {}}
                className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                  errorShake
                    ? 'border-red-400 bg-red-400'
                    : filled
                    ? 'border-amber-300 bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.6)]'
                    : 'border-white/35 bg-transparent'
                }`}
              />
            );
          })}
        </div>

        <div className="h-5 mb-5">
          {errorMsg && (
            <p className="text-xs text-rose-300 font-medium">{errorMsg}</p>
          )}
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-3.5 max-w-[260px] mx-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <motion.button
              key={num}
              whileTap={{ scale: 0.92 }}
              onClick={() => submitDigit(num.toString())}
              className="h-14 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xl font-semibold transition flex items-center justify-center"
            >
              {num}
            </motion.button>
          ))}

          <div className="h-14 flex items-center justify-center text-white/30">
            <HeartHandshake className="w-5 h-5" />
          </div>

          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => submitDigit('0')}
            className="h-14 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xl font-semibold transition flex items-center justify-center"
          >
            0
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={handleDelete}
            aria-label="Delete digit"
            className="h-14 rounded-2xl bg-rose-500/25 hover:bg-rose-500/40 border border-rose-400/20 text-rose-100 flex items-center justify-center transition"
          >
            <Delete className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default LoveLock;
