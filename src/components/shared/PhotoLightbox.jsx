import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const PhotoLightbox = ({ photos = [], currentIndex, onClose, onNavigate }) => {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < photos.length;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + photos.length) % photos.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  const handleDragEnd = (_, info) => {
    if (photos.length <= 1) return;
    if (info.offset.x < -60 || info.velocity.x < -300) {
      onNavigate((currentIndex + 1) % photos.length);
    } else if (info.offset.x > 60 || info.velocity.x > 300) {
      onNavigate((currentIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/92 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4"
        >
          {/* Top bar */}
          <div
            className="w-full max-w-5xl flex items-center justify-between text-white/80 mb-4 px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-medium tracking-widest uppercase">
              {currentIndex + 1} / {photos.length}
            </span>
            <button
              onClick={onClose}
              aria-label="Close lightbox"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image container with mobile swipe */}
          <div
            className="relative max-w-5xl w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {photos.length > 1 && (
              <button
                onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
                className="hidden sm:flex absolute left-4 z-10 w-11 h-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 text-white items-center justify-center transition"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={photos[currentIndex]}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                drag={photos.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={handleDragEnd}
                src={photos[currentIndex]}
                alt={`Memory ${currentIndex + 1}`}
                className="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl cursor-grab active:cursor-grabbing select-none"
              />
            </AnimatePresence>

            {photos.length > 1 && (
              <button
                onClick={() => onNavigate((currentIndex + 1) % photos.length)}
                aria-label="Next photo"
                className="hidden sm:flex absolute right-4 z-10 w-11 h-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 text-white items-center justify-center transition"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Thumbnail strip */}
          {photos.length > 1 && (
            <div
              className="flex gap-2 mt-5 overflow-x-auto max-w-full py-1 px-2"
              onClick={(e) => e.stopPropagation()}
            >
              {photos.map((src, idx) => (
                <button
                  key={idx}
                  onClick={() => onNavigate(idx)}
                  className={`w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 transition duration-200 ${
                    idx === currentIndex
                      ? 'border-white scale-105'
                      : 'border-transparent opacity-50 hover:opacity-85'
                  }`}
                >
                  <img src={src} alt="" decoding="async" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PhotoLightbox;
