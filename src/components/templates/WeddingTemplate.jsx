import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  Heart,
  ExternalLink,
  CalendarPlus,
  ArrowLeft,
  Shirt,
  Maximize2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import CountdownTimer from '../shared/CountdownTimer';
import PhotoLightbox from '../shared/PhotoLightbox';
import ScrollProgress from '../shared/ScrollProgress';
import MusicPlayer from '../MusicPlayer';
import { downloadICS, buildGoogleMapsUrl } from '../../utils/calendar';

const WeddingTemplate = ({ data, pageId, isPreview = false }) => {
  const [envelopeOpen, setEnvelopeOpen] = useState(isPreview || Boolean(data.skipEnvelope));
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const rsvpKey = `rsvp-wedding-${pageId}`;
  const [savedRsvp, setSavedRsvp] = useState(() => {
    try {
      const raw = localStorage.getItem(rsvpKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [form, setForm] = useState({
    name: '',
    attending: 'yes',
    guests: '2',
    events: (data.events || []).map((e) => e.name),
    note: '',
  });

  const bride = data.brideName || data.girlName || 'Aarohi';
  const groom = data.groomName || data.boyName || 'Kabir';
  const monogram = `${groom[0] || 'K'} & ${bride[0] || 'A'}`;
  const events = data.events || [];
  const photos = data.photos || [];
  const dressPalette = data.dressPalette || ['#d4af7a', '#163b31', '#881337', '#f5ebd9'];

  const formattedDate = data.eventDate
    ? new Date(data.eventDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Date To Be Announced';

  const toggleEventChoice = (evName) => {
    setForm((prev) => ({
      ...prev,
      events: prev.events.includes(evName)
        ? prev.events.filter((x) => x !== evName)
        : [...prev.events, evName],
    }));
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const payload = { ...form, submittedAt: new Date().toISOString() };
    localStorage.setItem(rsvpKey, JSON.stringify(payload));
    setSavedRsvp(payload);
    if (form.attending === 'yes') {
      confetti({
        particleCount: 80,
        spread: 70,
        colors: ['#c28a4d', '#ebdcc4', '#163b31', '#ffffff'],
        origin: { y: 0.7 },
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf9f5] text-[#3d2a1d] paper-texture relative">
      <ScrollProgress theme="wedding" />
      {!isPreview && (
        <Link
          to="/"
          className="fixed top-4 left-4 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#fffdf9]/90 hover:bg-white backdrop-blur-md border border-[#dec29b] text-[#5e3c27] text-xs font-semibold shadow-sm transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Magical Moments</span>
        </Link>
      )}

      <MusicPlayer musicUrl={data.music} songTitle={data.songTitle || 'Wedding Suite'} variant="wedding" />

      {/* WAX SEAL ENVELOPE GATE */}
      <AnimatePresence>
        {!envelopeOpen && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#163b31] via-[#0f2922] to-[#0a1c17] px-4"
          >
            <div className="max-w-md w-full bg-[#fbf9f5] rounded-[2rem] p-8 sm:p-12 text-center border border-[#dec29b]/70 shadow-2xl relative">
              <div className="absolute inset-3 border border-[#dec29b]/50 rounded-[1.5rem] pointer-events-none" />
              <p className="text-xs uppercase tracking-[0.3em] text-[#a8703b] font-semibold mb-3">
                Wedding Invitation
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3d2a1d] mb-2">
                {groom} &amp; {bride}
              </h1>
              <p className="font-editorial italic text-lg text-[#72482c] mb-8">
                {formattedDate}
              </p>

              <motion.button
                onClick={() => setEnvelopeOpen(true)}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                className="relative w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-[#cfa46e] via-[#a8703b] to-[#72482c] text-[#fffdf9] shadow-2xl flex flex-col items-center justify-center border-4 border-[#ebdcc4] group"
              >
                <span className="font-display text-2xl font-bold tracking-wider">{monogram}</span>
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-90 mt-1">
                  Tap Seal
                </span>
              </motion.button>

              <p className="text-xs text-[#8b5831]/80 mt-6 tracking-wide">
                Click the wax seal to open your invitation
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative pt-28 pb-20 px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#f6efe4] border border-[#dec29b] text-[#8b5831] text-xs font-semibold uppercase tracking-[0.25em] mb-8"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Together With Their Families</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mb-6"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full border border-[#cfa46e] flex items-center justify-center bg-[#fffdf9] shadow-sm">
              <span className="font-display text-2xl font-bold text-[#8b5831]">{monogram}</span>
            </div>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-semibold text-[#2d1e14] tracking-tight">
              {groom}
              <span className="font-script text-[#c28a4d] mx-3 sm:mx-5 font-normal text-5xl sm:text-7xl">
                &amp;
              </span>
              {bride}
            </h1>
          </motion.div>

          <p className="font-editorial italic text-2xl sm:text-3xl text-[#72482c] max-w-2xl mx-auto mb-8">
            {data.subtitle || 'Invite you to celebrate the beginning of their forever'}
          </p>

          {/* Date & Venue Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-6 px-6 py-3.5 rounded-2xl bg-[#fffdf9] border border-[#dec29b]/80 luxury-shadow mb-10 text-sm text-[#5e3c27]">
            <span className="inline-flex items-center gap-2 font-medium">
              <Calendar className="w-4 h-4 text-[#a8703b]" />
              {formattedDate}
            </span>
            {data.venue && (
              <>
                <span className="hidden sm:inline text-[#dec29b]">|</span>
                <span className="inline-flex items-center gap-2 font-medium">
                  <MapPin className="w-4 h-4 text-[#a8703b]" />
                  {data.venue}
                </span>
              </>
            )}
          </div>

          {/* Countdown */}
          <div className="mb-10">
            <CountdownTimer targetDate={data.eventDate} theme="wedding" pastLabel="Happily Married!" />
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() =>
                downloadICS({
                  title: `${groom} & ${bride}'s Wedding`,
                  description: data.message || data.subtitle,
                  location: [data.venue, data.address].filter(Boolean).join(', '),
                  startDate: data.eventDate,
                  durationHours: 6,
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#163b31] hover:bg-[#0f2922] text-[#fbf9f5] text-sm font-semibold shadow-lg transition"
            >
              <CalendarPlus className="w-4 h-4" />
              Save to Calendar
            </button>

            {(data.venue || data.address) && (
              <a
                href={buildGoogleMapsUrl(data.venue, data.address)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#fffdf9] hover:bg-[#f6efe4] border border-[#dec29b] text-[#5e3c27] text-sm font-semibold transition"
              >
                <MapPin className="w-4 h-4 text-[#a8703b]" />
                View Venue Map
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* INVITATION MESSAGE CARD */}
      {data.message && (
        <section className="py-16 px-4">
          <div className="max-w-3xl mx-auto bg-[#fffdf9] border border-[#dec29b]/70 rounded-[2rem] p-8 sm:p-14 text-center luxury-shadow relative">
            <div className="absolute inset-3 border border-[#ebdcc4] rounded-[1.5rem] pointer-events-none" />
            <Heart className="w-6 h-6 text-[#c28a4d] mx-auto mb-5" />
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2d1e14] mb-5">
              {data.title || 'With Joy in Our Hearts'}
            </h2>
            <p className="font-editorial text-xl sm:text-2xl text-[#5e3c27] leading-relaxed">
              {data.message}
            </p>
          </div>
        </section>
      )}

      {/* WEDDING ITINERARY */}
      {events.length > 0 && (
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[0.25em] text-[#a8703b] font-semibold">
                Celebration Schedule
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#2d1e14] mt-2">
                Wedding Itinerary
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((ev, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-[#fffdf9] border border-[#dec29b]/70 rounded-3xl p-7 luxury-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-[#f6efe4] text-[#8b5831] text-xs font-semibold uppercase tracking-wider">
                        {ev.date}
                      </span>
                      {ev.time && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#72482c]">
                          <Clock className="w-3.5 h-3.5 text-[#a8703b]" />
                          {ev.time}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#2d1e14] mb-2">
                      {ev.name}
                    </h3>
                    {ev.description && (
                      <p className="text-sm text-[#72482c] leading-relaxed mb-4">
                        {ev.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#f6efe4] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5e3c27]">
                    {ev.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#a8703b]" />
                        {ev.location}
                      </span>
                    )}
                    {ev.attire && (
                      <span className="inline-flex items-center gap-1.5 text-[#163b31] font-medium">
                        <Shirt className="w-3.5 h-3.5" />
                        {ev.attire}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DRESS CODE PALETTE */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto bg-[#163b31] text-[#fbf9f5] rounded-3xl p-8 text-center shadow-xl">
          <p className="text-xs uppercase tracking-[0.25em] text-[#dec29b] mb-2">
            Guest Attire Inspiration
          </p>
          <h3 className="font-display text-2xl sm:text-3xl mb-3">
            {data.dressCode || 'Traditional Elegance & Champagne Tones'}
          </h3>
          <div className="flex items-center justify-center gap-3 mt-5">
            {dressPalette.map((hex, i) => (
              <div
                key={i}
                title={hex}
                className="w-9 h-9 rounded-full border-2 border-[#fbf9f5]/80 shadow-md"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY */}
      {photos.length > 0 && (
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[0.25em] text-[#a8703b] font-semibold">
                Moments Together
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#2d1e14] mt-2">
                Pre-Wedding Gallery
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group cursor-pointer bg-[#fffdf9] p-2.5 rounded-3xl border border-[#dec29b]/60 luxury-shadow"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative bg-[#f6efe4]">
                    <img
                      src={photo}
                      alt={`Couple moment ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <span className="w-10 h-10 rounded-full bg-white/90 text-[#5e3c27] flex items-center justify-center">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RSVP SECTION */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto bg-[#fffdf9] border border-[#dec29b] rounded-[2rem] p-8 sm:p-12 luxury-shadow">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-[0.25em] text-[#a8703b] font-semibold">
              Kindly Respond
            </span>
            <h2 className="font-display text-4xl font-semibold text-[#2d1e14] mt-2">
              RSVP
            </h2>
            <p className="text-sm text-[#72482c] mt-2">
              Let us know if you will grace us with your presence
            </p>
          </div>

          {savedRsvp ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-12 h-12 text-[#163b31] mx-auto mb-3" />
              <h3 className="font-display text-2xl font-semibold text-[#2d1e14] mb-2">
                Thank You, {savedRsvp.name}!
              </h3>
              <p className="text-sm text-[#72482c] mb-6">
                {savedRsvp.attending === 'yes'
                  ? `We are thrilled to welcome you (${savedRsvp.guests} guest${Number(savedRsvp.guests) > 1 ? 's' : ''}).`
                  : 'We will miss you dearly and appreciate your warm wishes.'}
              </p>
              <button
                onClick={() => setSavedRsvp(null)}
                className="text-xs uppercase tracking-widest font-semibold text-[#a8703b] underline"
              >
                Update RSVP
              </button>
            </div>
          ) : (
            <form onSubmit={handleRsvpSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5e3c27] mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Rohan & Meera Sharma"
                  className="w-full px-4 py-3 rounded-xl bg-[#fbf9f5] border border-[#dec29b] text-sm focus:outline-none focus:ring-2 focus:ring-[#c28a4d]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5e3c27] mb-1.5">
                    Attendance
                  </label>
                  <select
                    value={form.attending}
                    onChange={(e) => setForm({ ...form, attending: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#fbf9f5] border border-[#dec29b] text-sm focus:outline-none focus:ring-2 focus:ring-[#c28a4d]"
                  >
                    <option value="yes">Joyfully Accepts</option>
                    <option value="no">Regretfully Declines</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5e3c27] mb-1.5">
                    Number of Guests
                  </label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#fbf9f5] border border-[#dec29b] text-sm focus:outline-none focus:ring-2 focus:ring-[#c28a4d]"
                  >
                    {['1', '2', '3', '4', '5+'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {events.length > 0 && form.attending === 'yes' && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5e3c27] mb-2">
                    Events Attending
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {events.map((ev) => {
                      const active = form.events.includes(ev.name);
                      return (
                        <button
                          type="button"
                          key={ev.name}
                          onClick={() => toggleEventChoice(ev.name)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                            active
                              ? 'bg-[#163b31] text-white border-[#163b31]'
                              : 'bg-[#fbf9f5] text-[#5e3c27] border-[#dec29b]'
                          }`}
                        >
                          {ev.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5e3c27] mb-1.5">
                  Blessings or Dietary Notes
                </label>
                <textarea
                  rows={3}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Share a blessing for the couple..."
                  className="w-full px-4 py-3 rounded-xl bg-[#fbf9f5] border border-[#dec29b] text-sm focus:outline-none focus:ring-2 focus:ring-[#c28a4d]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#8b5831] via-[#c28a4d] to-[#8b5831] text-white font-semibold shadow-lg hover:opacity-95 transition"
              >
                Confirm RSVP
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="bg-[#163b31] text-[#fbf9f5] py-10 text-center px-4">
        <p className="font-script text-4xl text-[#ebdcc4] mb-1">
          {groom} &amp; {bride}
        </p>
        <p className="text-xs uppercase tracking-[0.25em] text-[#dec29b]/70">
          Magical Moments Wedding Suite
        </p>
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

export default WeddingTemplate;
