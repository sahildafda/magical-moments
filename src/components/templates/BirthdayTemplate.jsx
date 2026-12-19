import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cake,
  Calendar,
  MapPin,
  Gift,
  Sparkles,
  CalendarPlus,
  ExternalLink,
  Send,
  CheckCircle2,
  ArrowLeft,
  Clock,
  Maximize2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import CountdownTimer from '../shared/CountdownTimer';
import PhotoLightbox from '../shared/PhotoLightbox';
import ScrollProgress from '../shared/ScrollProgress';
import MusicPlayer from '../MusicPlayer';
import { downloadICS, buildGoogleMapsUrl } from '../../utils/calendar';

const BirthdayTemplate = ({ data, pageId, isPreview = false }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const wishesKey = `wishes-birthday-${pageId}`;
  const rsvpKey = `rsvp-birthday-${pageId}`;

  const [wishes, setWishes] = useState(() => {
    try {
      const saved = localStorage.getItem(wishesKey);
      return saved ? JSON.parse(saved) : data.wishes || [];
    } catch {
      return data.wishes || [];
    }
  });

  const [savedRsvp, setSavedRsvp] = useState(() => {
    try {
      const raw = localStorage.getItem(rsvpKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState('yes');
  const [wishText, setWishText] = useState('');

  const honoree = data.honoreeName || data.girlName || data.boyName || 'Ananya';
  const photos = data.photos || [];
  const highlights = data.highlights || [];

  const formattedDate = data.eventDate
    ? new Date(data.eventDate).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Date Coming Soon';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const rsvpData = { name: guestName.trim(), attending };
    localStorage.setItem(rsvpKey, JSON.stringify(rsvpData));
    setSavedRsvp(rsvpData);

    if (wishText.trim()) {
      const newWish = {
        author: guestName.trim(),
        message: wishText.trim(),
        createdAt: new Date().toLocaleDateString(),
      };
      const updated = [newWish, ...wishes];
      setWishes(updated);
      localStorage.setItem(wishesKey, JSON.stringify(updated));
    }

    confetti({
      particleCount: 90,
      spread: 75,
      colors: ['#fbbf24', '#f43f5e', '#c084fc', '#ffffff'],
      origin: { y: 0.7 },
    });
    setWishText('');
  };

  return (
    <div className="min-h-screen bg-[#180a1f] text-white relative overflow-hidden">
      <ScrollProgress theme="birthday" />
      {!isPreview && (
        <Link
          to="/"
          className="fixed top-4 left-4 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white text-xs font-semibold transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Magical Moments</span>
        </Link>
      )}

      <MusicPlayer musicUrl={data.music} songTitle={data.songTitle || 'Birthday Mix'} variant="birthday" />

      {/* HERO */}
      <section className="relative pt-28 pb-20 px-4">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[620px] h-[620px] rounded-full bg-rose-500/20 blur-[140px] pointer-events-none" />
        <div className="absolute top-20 right-10 w-[350px] h-[350px] rounded-full bg-amber-400/15 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-xs font-semibold uppercase tracking-[0.25em] mb-7"
          >
            <Cake className="w-3.5 h-3.5 text-amber-300" />
            <span>{data.milestone || 'Birthday Celebration'}</span>
          </motion.div>

          {data.coverPhoto && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-36 h-36 sm:w-44 sm:h-44 mx-auto mb-8 rounded-full p-1.5 bg-gradient-to-tr from-amber-300 via-rose-400 to-purple-500 shadow-2xl"
            >
              <img
                src={data.coverPhoto}
                alt={honoree}
                className="w-full h-full rounded-full object-cover border-4 border-[#180a1f]"
              />
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-rose-200 to-amber-300"
          >
            {honoree}&apos;s Birthday
          </motion.h1>

          <p className="font-editorial italic text-2xl sm:text-3xl text-rose-100/85 max-w-2xl mx-auto mb-9">
            {data.title || 'Join us for an unforgettable evening of laughter, cake & champagne'}
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-4 px-6 py-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-sm text-rose-100 mb-10">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-300" />
              {formattedDate}
            </span>
            {data.time && (
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-300" />
                {data.time}
              </span>
            )}
            {data.venue && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-300" />
                {data.venue}
              </span>
            )}
          </div>

          <div className="mb-10">
            <CountdownTimer targetDate={data.eventDate} theme="birthday" pastLabel="It's Party Time!" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() =>
                downloadICS({
                  title: `${honoree}'s Birthday Celebration`,
                  description: data.message,
                  location: [data.venue, data.address].filter(Boolean).join(', '),
                  startDate: data.eventDate,
                  durationHours: 4,
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 font-semibold text-sm shadow-lg hover:brightness-105 transition"
            >
              <CalendarPlus className="w-4 h-4" />
              Add to Calendar
            </button>

            {(data.venue || data.address) && (
              <a
                href={buildGoogleMapsUrl(data.venue, data.address)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-semibold transition"
              >
                <MapPin className="w-4 h-4 text-amber-300" />
                Directions
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* HOST INVITE NOTE */}
      {data.message && (
        <section className="py-12 px-4">
          <div className="max-w-3xl mx-auto rounded-[2rem] bg-white/5 backdrop-blur-xl border border-white/15 p-8 sm:p-12 text-center">
            <Sparkles className="w-6 h-6 text-amber-300 mx-auto mb-4" />
            <p className="font-editorial text-xl sm:text-2xl text-rose-50 leading-relaxed">
              {data.message}
            </p>
            {data.dressCode && (
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-300/15 border border-amber-300/30 text-amber-200 text-xs font-semibold uppercase tracking-widest">
                Dress Code: {data.dressCode}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CELEBRATION HIGHLIGHTS */}
      {highlights.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-center mb-10 text-amber-100">
              Evening Schedule
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {highlights.map((item, i) => (
                <div
                  key={i}
                  className="rounded-3xl bg-white/5 border border-white/10 p-6 hover:border-amber-300/40 transition"
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                    {item.time}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-rose-100/70">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* GIFT NOTE */}
      {data.giftNote && (
        <section className="py-8 px-4">
          <div className="max-w-2xl mx-auto rounded-3xl bg-gradient-to-r from-rose-500/20 to-amber-500/20 border border-amber-300/25 p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-amber-400/20 flex items-center justify-center flex-shrink-0 text-amber-300">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-amber-100">A Note on Gifts</h3>
              <p className="text-sm text-rose-100/80 mt-1">{data.giftNote}</p>
            </div>
          </div>
        </section>
      )}

      {/* PHOTO GALLERY */}
      {photos.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-center mb-10 text-amber-100">
              Favorite Memories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {photos.map((photo, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group cursor-pointer rounded-3xl overflow-hidden bg-white/5 border border-white/10 p-2"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative bg-white/5">
                    <img
                      src={photo}
                      alt={`Birthday memory ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <Maximize2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RSVP + BIRTHDAY WISH WALL */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Form */}
          <div className="rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/15 p-8">
            <h2 className="font-display text-3xl font-bold text-amber-100 mb-2">
              RSVP &amp; Leave a Wish
            </h2>
            <p className="text-sm text-rose-100/70 mb-6">
              Confirm your spot and drop a birthday note for {honoree}.
            </p>

            {savedRsvp && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center gap-3 text-sm text-emerald-200">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span>
                  RSVP saved for <strong>{savedRsvp.name}</strong> ({savedRsvp.attending === 'yes' ? 'Attending' : 'Sent Wishes'}).
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-rose-200/80 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-rose-200/80 mb-1.5">
                  Will You Join Us?
                </label>
                <select
                  value={attending}
                  onChange={(e) => setAttending(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#25122e] border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <option value="yes">Count Me In!</option>
                  <option value="no">Sending Love From Afar</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-rose-200/80 mb-1.5">
                  Birthday Wish
                </label>
                <textarea
                  rows={3}
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  placeholder={`Write something special for ${honoree}...`}
                  className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 font-semibold shadow-lg hover:brightness-105 transition"
              >
                <Send className="w-4 h-4" />
                Send RSVP &amp; Wish
              </button>
            </form>
          </div>

          {/* Wish Wall */}
          <div className="rounded-[2rem] bg-white/5 border border-white/10 p-8">
            <h3 className="font-display text-2xl font-bold text-amber-100 mb-5">
              Birthday Wish Wall ({wishes.length})
            </h3>
            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
              {wishes.length === 0 ? (
                <p className="text-sm text-rose-100/60">Be the first to leave a birthday wish!</p>
              ) : (
                wishes.map((w, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-sm text-rose-50 leading-relaxed">&ldquo;{w.message}&rdquo;</p>
                    <p className="text-xs font-semibold text-amber-300 mt-2">— {w.author}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs uppercase tracking-[0.25em] text-rose-200/50">
        Magical Moments Birthday Edition
      </footer>

      <PhotoLightbox
        photos={photos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export default BirthdayTemplate;
