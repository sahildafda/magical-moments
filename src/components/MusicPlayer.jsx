import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

const MusicPlayer = ({ musicUrl, songTitle = 'Our Song', variant = 'romantic' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current && musicUrl) {
      audioRef.current.volume = 0.35;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsMuted(false);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  }, [musicUrl]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
          audioRef.current.muted = false;
        })
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    const nextMuted = !isMuted;
    audioRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  if (!musicUrl) return null;

  const isDark = variant === 'party' || variant === 'birthday';
  const isWedding = variant === 'wedding';

  const containerCls = isDark
    ? 'bg-zinc-900/85 border border-white/15 text-white'
    : isWedding
    ? 'bg-[#fffdf9]/90 border border-[#dec29b]/70 text-[#5e3c27]'
    : 'bg-white/85 border border-rose-200/80 text-rose-950';

  const accentBtnCls = isDark
    ? 'bg-gradient-to-r from-fuchsia-500 to-amber-500 text-white'
    : isWedding
    ? 'bg-gradient-to-r from-[#8b5831] to-[#c28a4d] text-white'
    : 'bg-gradient-to-r from-rose-500 to-pink-600 text-white';

  return (
    <>
      <audio ref={audioRef} loop preload="metadata">
        <source src={musicUrl} type="audio/mpeg" />
      </audio>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', bounce: 0.35 }}
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-3 px-3 py-2 rounded-full backdrop-blur-xl shadow-2xl ${containerCls}`}
      >
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-transform active:scale-95 ${accentBtnCls}`}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <div className="hidden sm:flex flex-col pr-1 min-w-[90px]">
          <span className="text-[11px] font-semibold tracking-wide truncate max-w-[120px] flex items-center gap-1.5">
            <Music className="w-3 h-3 opacity-70" />
            {songTitle}
          </span>
          <div className="flex items-end gap-0.5 h-3 mt-0.5">
            {[0, 1, 2, 3].map((bar) => (
              <motion.span
                key={bar}
                className="w-1 rounded-full bg-current opacity-50"
                animate={
                  isPlaying && !isMuted
                    ? { height: ['3px', '11px', '4px', '9px', '3px'] }
                    : { height: '3px' }
                }
                transition={{
                  duration: 1.1,
                  delay: bar * 0.15,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
            <span className="text-[10px] opacity-60 ml-1.5">
              {isPlaying ? (isMuted ? 'Muted' : 'Playing') : 'Paused'}
            </span>
          </div>
        </div>

        <button
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center opacity-75 hover:opacity-100 transition"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </motion.div>
    </>
  );
};

export default MusicPlayer;
