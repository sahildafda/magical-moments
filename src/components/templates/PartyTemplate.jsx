import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Disc3,
  MapPin,
  Calendar,
  Clock,
  Ticket,
  Sparkles,
  CalendarPlus,
  ExternalLink,
  Shirt,
  Wine,
  ArrowLeft,
  CheckCircle2,
  Maximize2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import CountdownTimer from '../shared/CountdownTimer';
import PhotoLightbox from '../shared/PhotoLightbox';
import ScrollProgress from '../shared/ScrollProgress';
import MusicPlayer from '../MusicPlayer';
import { downloadICS, buildGoogleMapsUrl } from '../../utils/calendar';

const PartyTemplate = ({ data, pageId, isPreview = false }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const passKey = `vip-pass-party-${pageId}`;

  const [vipPass, setVipPass] = useState(() => {
    try {
      const raw = localStorage.getItem(passKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [guestName, setGuestName] = useState('');
  const [plusOnes, setPlusOnes] = useState('0');
  const [songRequest, setSongRequest] = useState('');

  const photos = data.photos || [];
  const perks = data.highlights || [];

  const formattedDate = data.eventDate
    ? new Date(data.eventDate).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'This Weekend';

  const handleClaimPass = (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const code = `VIP-${Math.floor(1000 + Math.random() * 9000)}`;
    const pass = {
      name: guestName.trim(),
      plusOnes,
      songRequest: songRequest.trim(),
      code,
    };
    localStorage.setItem(passKey, JSON.stringify(pass));
    setVipPass(pass);
    confetti({
      particleCount: 95,
      spread: 85,
      colors: ['#d946ef', '#f59e0b', '#22d3ee', '#ffffff'],
      origin: { y: 0.7 },
    });
  };

  return (
    <div className="min-h-screen bg-[#07070c] text-white relative overflow-hidden">
      <ScrollProgress theme="party" />
      {!isPreview && (
        <Link
          to="/"
          className="fixed top-4 left-4 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-zinc-900/80 hover:bg-zinc-800 backdrop-blur-md border border-white/15 text-zinc-200 text-xs font-semibold transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Magical Moments</span>
        </Link>
      )}

      <MusicPlayer musicUrl={data.music} songTitle={data.songTitle || 'Afterhours Mix'} variant="party" />

      {/* Neon Glow Backdrop */}
      <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full bg-fuchsia-600/20 blur-[150px] pointer-events-none" />
      <div className="absolute top-60 right-0 w-[420px] h-[420px] rounded-full bg-amber-500/15 blur-[140px] pointer-events-none" />

      {/* HERO */}
      <section className="relative pt-28 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/35 text-fuchsia-300 text-xs font-semibold uppercase tracking-[0.25em] mb-7"
          >
            <Disc3 className="w-3.5 h-3.5 animate-spin-slow" />
            <span>{data.tag || 'Exclusive VIP Invite'}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-modern text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight mb-5 bg-clip-text text-transparent bg-gradient-to-r from-white via-fuchsia-200 to-amber-300"
          >
            {data.title || 'Midnight Rooftop Soirée'}
          </motion.h1>

          <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl mx-auto mb-9">
            {data.subtitle || 'Hosted by ' + (data.hostName || 'The Crew') + ' — Good music, signature pours & late-night energy.'}
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-4 px-6 py-3.5 rounded-2xl bg-zinc-900/80 border border-white/10 text-sm text-zinc-200 mb-10">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-fuchsia-400" />
              {formattedDate}
            </span>
            {data.time && (
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                {data.time}
              </span>
            )}
            {data.venue && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-fuchsia-400" />
                {data.venue}
              </span>
            )}
          </div>

          <div className="mb-10">
            <CountdownTimer targetDate={data.eventDate} theme="party" pastLabel="Doors Are Open!" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() =>
                downloadICS({
                  title: data.title || 'VIP Party Invitation',
                  description: data.message,
                  location: [data.venue, data.address].filter(Boolean).join(', '),
                  startDate: data.eventDate,
                  durationHours: 5,
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(217,70,239,0.35)] hover:brightness-110 transition"
            >
              <CalendarPlus className="w-4 h-4" />
              Save the Night
            </button>

            {(data.venue || data.address) && (
              <a
                href={buildGoogleMapsUrl(data.venue, data.address)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-zinc-200 text-sm font-semibold transition"
              >
                <MapPin className="w-4 h-4 text-amber-400" />
                Venue Pin
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* THE VIBE & LINEUP */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            <div className="rounded-3xl bg-zinc-900/70 border border-white/10 p-6">
              <Shirt className="w-6 h-6 text-fuchsia-400 mb-3" />
              <p className="text-xs uppercase tracking-widest text-zinc-400">Dress Code</p>
              <h3 className="font-modern text-xl font-bold mt-1">
                {data.dressCode || 'All Black & Metallic'}
              </h3>
            </div>

            <div className="rounded-3xl bg-zinc-900/70 border border-white/10 p-6">
              <Disc3 className="w-6 h-6 text-amber-400 mb-3" />
              <p className="text-xs uppercase tracking-widest text-zinc-400">Soundtrack</p>
              <h3 className="font-modern text-xl font-bold mt-1">
                {data.musicVibe || 'Afro House, Hip-Hop & Nu-Disco'}
              </h3>
            </div>

            <div className="rounded-3xl bg-zinc-900/70 border border-white/10 p-6">
              <Wine className="w-6 h-6 text-cyan-400 mb-3" />
              <p className="text-xs uppercase tracking-widest text-zinc-400">Bar &amp; Bites</p>
              <h3 className="font-modern text-xl font-bold mt-1">
                {data.menuHighlight || 'Craft Cocktails & Midnight Tapas'}
              </h3>
            </div>
          </div>

          {perks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {perks.map((p, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-zinc-900/50 border border-fuchsia-500/20 p-6 flex items-start gap-4"
                >
                  <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-white">{p.title}</h4>
                      {p.time && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-fuchsia-300">
                          {p.time}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-400 mt-1">{p.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* GALLERY */}
      {photos.length > 0 && (
        <section className="py-14 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-modern text-3xl sm:text-4xl font-bold text-center mb-8">
              Set the Mood
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {photos.map((photo, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group cursor-pointer rounded-3xl overflow-hidden bg-zinc-900 border border-white/10 p-1.5"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative bg-zinc-800">
                    <img
                      src={photo}
                      alt={`Party mood ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <Maximize2 className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* VIP GUEST PASS GENERATOR */}
      <section className="py-20 px-4">
        <div className="max-w-xl mx-auto">
          {vipPass ? (
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="rounded-[2rem] bg-gradient-to-br from-zinc-900 via-[#1b1026] to-zinc-900 border border-fuchsia-400/40 p-8 shadow-[0_0_45px_rgba(217,70,239,0.2)] relative"
            >
              <div className="flex items-center justify-between border-b border-dashed border-white/20 pb-5 mb-5">
                <div className="flex items-center gap-2 text-fuchsia-300 text-xs font-bold uppercase tracking-[0.25em]">
                  <Ticket className="w-4 h-4" />
                  <span>Confirmed VIP Pass</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Active
                </span>
              </div>

              <h3 className="font-modern text-3xl font-extrabold text-white mb-1">
                {vipPass.name}
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                Admits 1{Number(vipPass.plusOnes) > 0 ? ` + ${vipPass.plusOnes} Guest` : ''} · {data.venue || 'Private Venue'}
              </p>

              <div className="flex items-center justify-between bg-black/40 rounded-2xl p-4 border border-white/10">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400">Pass ID</p>
                  <p className="font-mono text-lg font-bold text-amber-300">{vipPass.code}</p>
                </div>
                {vipPass.songRequest && (
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400">DJ Request</p>
                    <p className="text-xs text-fuchsia-300 font-medium max-w-[160px] truncate">
                      {vipPass.songRequest}
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={() => setVipPass(null)}
                className="mt-6 text-xs uppercase tracking-widest text-zinc-400 hover:text-white underline"
              >
                Edit Guest Details
              </button>
            </motion.div>
          ) : (
            <div className="rounded-[2rem] bg-zinc-900/90 border border-white/15 p-8 sm:p-10">
              <div className="text-center mb-7">
                <Ticket className="w-8 h-8 text-fuchsia-400 mx-auto mb-3" />
                <h2 className="font-modern text-3xl font-bold">Claim Your VIP Pass</h2>
                <p className="text-sm text-zinc-400 mt-1">
                  RSVP to unlock your digital entry ticket
                </p>
              </div>

              <form onSubmit={handleClaimPass} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                    Guest Name
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                    Bringing a Plus-One?
                  </label>
                  <select
                    value={plusOnes}
                    onChange={(e) => setPlusOnes(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#101018] border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                  >
                    <option value="0">Just Me</option>
                    <option value="1">+1 Guest</option>
                    <option value="2">+2 Guests</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                    Song Request for the DJ (Optional)
                  </label>
                  <input
                    type="text"
                    value={songRequest}
                    onChange={(e) => setSongRequest(e.target.value)}
                    placeholder="e.g. Blinding Lights — The Weeknd"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-amber-500 text-white font-semibold shadow-lg hover:brightness-110 transition"
                >
                  Generate My VIP Pass
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs uppercase tracking-[0.25em] text-zinc-500">
        Magical Moments Party Edition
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

export default PartyTemplate;
