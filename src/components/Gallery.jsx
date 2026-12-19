import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { Lock, Sparkles, Eye, Maximize2, Shuffle } from 'lucide-react';
import confetti from 'canvas-confetti';
import PhotoLightbox from './shared/PhotoLightbox';

const GRID = 3;

const Gallery = ({ photos = [], puzzlePhoto, coupleId = 'default' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const [selectedIndex, setSelectedIndex] = useState(null);
  const storageKey = `gallery-unlocked-${coupleId}`;

  const [unlocked, setUnlocked] = useState(() => {
    if (!puzzlePhoto) return true;
    return localStorage.getItem(storageKey) === 'true';
  });
  const [solved, setSolved] = useState(unlocked);
  const [tiles, setTiles] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [moves, setMoves] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [tileSize, setTileSize] = useState(0);
  const puzzleRef = useRef(null);

  const shuffleTiles = useCallback(() => {
    const ordered = Array.from({ length: GRID * GRID }, (_, i) => i);
    const shuffled = [...ordered].sort(() => Math.random() - 0.5);
    if (shuffled.join() === ordered.join()) shuffled.reverse();
    setTiles(shuffled);
    setSelectedSlot(null);
    setMoves(0);
  }, []);

  useEffect(() => {
    if (!puzzlePhoto) {
      setUnlocked(true);
      setSolved(true);
      return;
    }
    const saved = localStorage.getItem(storageKey) === 'true';
    setUnlocked(saved);
    setSolved(saved);
    if (!saved) {
      shuffleTiles();
    }
  }, [puzzlePhoto, storageKey, shuffleTiles]);

  useEffect(() => {
    if (!puzzleRef.current) return;
    const measure = () => {
      const size = puzzleRef.current?.offsetWidth;
      if (size) setTileSize(Math.floor(size / GRID));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [isInView, unlocked]);

  const completePuzzle = useCallback(() => {
    setSolved(true);
    setCelebrating(true);
    localStorage.setItem(storageKey, 'true');
    confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } });
    setTimeout(() => {
      setCelebrating(false);
      setUnlocked(true);
    }, 1600);
  }, [storageKey]);

  const handleTileClick = (idx) => {
    if (solved || celebrating) return;
    if (selectedSlot === null) {
      setSelectedSlot(idx);
      return;
    }
    if (selectedSlot === idx) {
      setSelectedSlot(null);
      return;
    }

    const next = [...tiles];
    [next[selectedSlot], next[idx]] = [next[idx], next[selectedSlot]];
    setTiles(next);
    setMoves((m) => m + 1);
    setSelectedSlot(null);

    if (next.every((v, i) => v === i)) {
      completePuzzle();
    }
  };

  const handleSolveInstant = () => {
    setTiles(Array.from({ length: GRID * GRID }, (_, i) => i));
    completePuzzle();
  };

  if (!photos.length && !puzzlePhoto) return null;

  return (
    <section
      ref={ref}
      className="py-24 sm:py-32 px-4 bg-gradient-to-b from-[#fdf2f4] via-[#fff5f7] to-[#fbe7ec]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-rose-600 font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Captured Memories</span>
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-slate-900 mb-3">
            Our Beautiful Moments
          </h2>
          <p className="font-editorial italic text-xl sm:text-2xl text-rose-800/75">
            {unlocked
              ? 'Every frame holds a story we treasure forever'
              : 'Complete the photo puzzle below to unlock the gallery'}
          </p>
        </motion.div>

        {/* PUZZLE GATE */}
        <AnimatePresence>
          {!unlocked && puzzlePhoto && (
            <motion.div
              key="puzzle"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              className="flex flex-col items-center mb-16"
            >
              {celebrating ? (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-2xl sm:text-3xl font-bold text-rose-600 mb-6"
                >
                  Unlocked! Revealing your memories...
                </motion.p>
              ) : (
                <p className="text-sm text-slate-600 mb-5 text-center">
                  Tap any two tiles to swap them into place
                </p>
              )}

              <div
                ref={puzzleRef}
                className="relative rounded-3xl overflow-hidden romantic-shadow border-4 border-white"
                style={{
                  width: 'min(84vw, 360px)',
                  height: 'min(84vw, 360px)',
                  display: 'grid',
                  gridTemplateColumns: `repeat(${GRID}, 1fr)`,
                  gridTemplateRows: `repeat(${GRID}, 1fr)`,
                  gap: solved ? 0 : 3,
                  background: '#ffe4e6',
                }}
              >
                {tileSize > 0 &&
                  tiles.map((tileIdx, slotIdx) => {
                    const col = tileIdx % GRID;
                    const row = Math.floor(tileIdx / GRID);
                    const isSelected = selectedSlot === slotIdx;
                    const isCorrect = tileIdx === slotIdx;

                    return (
                      <motion.button
                        type="button"
                        key={tileIdx}
                        layout
                        onClick={() => handleTileClick(slotIdx)}
                        className="relative overflow-hidden focus:outline-none"
                        style={{
                          backgroundImage: `url(${encodeURI(puzzlePhoto)})`,
                          backgroundSize: `${tileSize * GRID}px ${tileSize * GRID}px`,
                          backgroundPosition: `${-col * tileSize}px ${-row * tileSize}px`,
                          backgroundRepeat: 'no-repeat',
                          boxShadow: isSelected
                            ? 'inset 0 0 0 3px #e11d48'
                            : isCorrect && !solved
                            ? 'inset 0 0 0 2px rgba(16,185,129,0.65)'
                            : 'none',
                        }}
                      />
                    );
                  })}
              </div>

              {!solved && (
                <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                  <span className="px-4 py-1.5 rounded-full bg-white border border-rose-200 text-xs font-semibold text-slate-600">
                    Moves: {moves}
                  </span>
                  <button
                    onClick={shuffleTiles}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white hover:bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 transition"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    Reshuffle
                  </button>
                  {moves >= 8 && (
                    <button
                      onClick={handleSolveInstant}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-sm transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Unlock Gallery
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* LOCKED PREVIEW */}
        {!unlocked && photos.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 pointer-events-none select-none">
            {photos.slice(0, 6).map((photo, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-2xl overflow-hidden relative shadow-md border border-white/60"
              >
                <img
                  src={photo}
                  alt=""
                  className="w-full h-full object-cover blur-lg brightness-75 scale-105"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-rose-950/20">
                  <Lock className="w-6 h-6 mb-1 opacity-90" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* UNLOCKED GALLERY */}
        <AnimatePresence>
          {unlocked && photos.length > 0 && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {photos.map((photo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  transition={{ delay: index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedIndex(index)}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white p-2 romantic-shadow border border-rose-100"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-rose-50 relative">
                    <img
                      src={photo}
                      alt={`Memory ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                      <span className="text-white text-sm font-medium tracking-wide">
                        Memory #{index + 1}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <PhotoLightbox
        photos={photos}
        currentIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNavigate={(idx) => setSelectedIndex(idx)}
      />
    </section>
  );
};

export default Gallery;
