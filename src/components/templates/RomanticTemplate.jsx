import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../Hero';
import LoveLetter from '../LoveLetter';
import Gallery from '../Gallery';
import Timeline from '../Timeline';
import Surprise from '../Surprise';
import MusicPlayer from '../MusicPlayer';
import ScrollProgress from '../shared/ScrollProgress';

const RomanticTemplate = ({ data, pageId, isPreview = false }) => {
  const sectionsRef = useRef(null);

  const scrollToSections = () => {
    sectionsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#fdf2f4]">
      <ScrollProgress theme="romantic" />
      {!isPreview && (
        <Link
          to="/"
          className="fixed top-4 left-4 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-rose-200/80 text-rose-800 text-xs font-semibold shadow-sm transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Magical Moments</span>
        </Link>
      )}

      <MusicPlayer musicUrl={data.music} songTitle={data.songTitle || 'Our Song'} variant="romantic" />

      <Hero
        boyName={data.boyName}
        girlName={data.girlName}
        title={data.title}
        eventDate={data.eventDate}
        coverPhoto={data.coverPhoto || data.photos?.[0]}
        onOpenSurprise={scrollToSections}
      />

      <div ref={sectionsRef}>
        <LoveLetter
          title={data.title}
          message={data.message}
          senderName={data.boyName}
        />

        <Gallery
          photos={data.photos || []}
          puzzlePhoto={data.puzzlePhoto}
          coupleId={pageId}
        />

        <Timeline timeline={data.timeline || []} />

        {data.isSurprise !== false && (
          <Surprise
            boyName={data.boyName}
            girlName={data.girlName}
            surpriseHeading={data.surpriseHeading}
            surpriseMessage={data.surpriseMessage}
          />
        )}
      </div>

      <footer className="bg-gradient-to-r from-rose-700 via-pink-700 to-rose-600 text-white py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 font-script text-3xl mb-2"
          >
            <span>Crafted with Love</span>
            <Heart className="w-5 h-5 fill-white" />
          </motion.div>
          <p className="font-body text-xs uppercase tracking-[0.2em] text-rose-100/80">
            Magical Moments Studio
          </p>
        </div>
      </footer>
    </div>
  );
};

export default RomanticTemplate;
