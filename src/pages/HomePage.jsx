import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  Sparkles,
  Cake,
  Disc3,
  Gem,
  ArrowRight,
  CalendarCheck,
  Music,
  Lock,
  Image as ImageIcon,
  ShieldCheck,
} from 'lucide-react';

const CATEGORIES = [
  {
    id: 'romantic',
    name: 'Romantic Keepsake',
    badge: 'Couples & Anniversaries',
    description:
      'Passcode-locked love letters, interactive photo puzzle gates, alternating memory timelines, background music, and confetti finales.',
    demoPath: '/romantic-demo',
    demoLabel: 'Open Romantic Demo',
    icon: Heart,
    accent: 'from-rose-500 to-pink-600',
    cardBg: 'bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200',
    features: ['4-Digit Secret Lock', '3x3 Photo Puzzle Gate', 'Memory Timeline & Finale'],
  },
  {
    id: 'wedding',
    name: 'Wedding Invitation',
    badge: 'Royal Ivory & Gold',
    description:
      'Wax-seal envelope opening, couple monogram, multi-event itinerary, dress code color swatches, .ics calendar download, and RSVP form.',
    demoPath: '/wedding-demo',
    demoLabel: 'Open Wedding Demo',
    icon: Gem,
    accent: 'from-[#8b5831] to-[#c28a4d]',
    cardBg: 'bg-gradient-to-br from-[#fbf9f5] to-[#f6efe4] border-[#dec29b]',
    features: ['Wax Seal Reveal', 'Multi-Event Schedule', 'Interactive Guest RSVP'],
  },
  {
    id: 'birthday',
    name: 'Birthday Invitation',
    badge: 'Midnight Plum & Champagne',
    description:
      'Milestone spotlight, live birthday countdown, evening highlights, gift wishlist note, photo gallery, and a live Birthday Wish Wall.',
    demoPath: '/birthday-demo',
    demoLabel: 'Open Birthday Demo',
    icon: Cake,
    accent: 'from-amber-400 to-rose-500',
    cardBg: 'bg-gradient-to-br from-[#230e2c] to-[#15081b] border-amber-400/30 text-white',
    dark: true,
    features: ['Live Countdown', 'Interactive Wish Wall', 'Calendar & Map Links'],
  },
  {
    id: 'party',
    name: 'Party Invitation',
    badge: 'Obsidian VIP Nightlife',
    description:
      'Ticket-style hero, dress code & DJ lineup cards, midnight countdown, and an interactive RSVP that issues a digital VIP Guest Pass.',
    demoPath: '/party-demo',
    demoLabel: 'Open Party Demo',
    icon: Disc3,
    accent: 'from-fuchsia-500 to-amber-500',
    cardBg: 'bg-gradient-to-br from-zinc-900 to-[#110a1a] border-fuchsia-500/30 text-white',
    dark: true,
    features: ['VIP Pass Generator', 'DJ Song Requests', 'Dress Code & Bar Lineup'],
  },
];

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#fdf8f9] text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-600 to-amber-500 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              Magical Moments
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#experiences" className="hover:text-rose-600 transition">Experiences</a>
            <a href="#privacy" className="hover:text-rose-600 transition">Privacy</a>
          </nav>

          <a
            href="#experiences"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-rose-600 text-white text-xs sm:text-sm font-semibold transition shadow-sm"
          >
            <span>Explore Templates</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 px-4 overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-[480px] h-[480px] bg-rose-200/40 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-[400px] h-[400px] bg-amber-200/35 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-rose-200 text-rose-700 text-xs font-semibold uppercase tracking-[0.22em] shadow-sm mb-7"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Digital Keepsakes &amp; Bespoke Invitations</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-7xl font-bold text-slate-900 leading-[1.08] tracking-tight mb-6"
          >
            Celebrate Every Chapter in{' '}
            <span className="gradient-text italic font-normal">Unforgettable</span> Style
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            From private romantic memory vaults to royal wedding invitations, milestone birthdays,
            and VIP rooftop parties — bespoke digital experiences crafted for life&apos;s biggest moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#experiences"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white font-semibold shadow-xl shadow-rose-500/25 hover:brightness-105 transition"
            >
              <span>Explore 4 Experiences</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Feature Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-12 text-xs font-medium text-slate-600">
            {[
              { icon: Lock, text: 'Private Passcode-Protected Links' },
              { icon: CalendarCheck, text: '1-Click .ICS Calendar & RSVP' },
              { icon: Music, text: 'Custom Background Music' },
              { icon: ImageIcon, text: 'Lightbox & Puzzle Gallery' },
            ].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/90 border border-slate-200/80 shadow-sm"
              >
                <item.icon className="w-3.5 h-3.5 text-rose-500" />
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Experience Templates */}
      <section id="experiences" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-rose-600 font-semibold">
            Four Signature Experiences
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 mt-2">
            Crafted for Every Occasion
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-[2rem] border p-8 sm:p-9 shadow-xl flex flex-col justify-between transition ${cat.cardBg}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.accent} text-white flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                        cat.dark
                          ? 'bg-white/10 text-white/90'
                          : 'bg-white/80 text-slate-700 border border-black/5'
                      }`}
                    >
                      {cat.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                    {cat.name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      cat.dark ? 'text-white/75' : 'text-slate-600'
                    }`}
                  >
                    {cat.description}
                  </p>

                  <ul className="space-y-2 mb-8">
                    {cat.features.map((feat, i) => (
                      <li
                        key={i}
                        className={`text-xs font-medium flex items-center gap-2 ${
                          cat.dark ? 'text-white/85' : 'text-slate-700'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={cat.demoPath}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                      cat.dark
                        ? 'bg-white text-slate-950 hover:bg-amber-200'
                        : 'bg-slate-900 text-white hover:bg-rose-600'
                    }`}
                  >
                    <span>{cat.demoLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Privacy Notice Section */}
      <section id="privacy" className="py-14 px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="rounded-3xl bg-white border border-rose-100 p-8 sm:p-10 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Private by Design
            </h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Personal celebration pages are never listed in a public directory. Each page is accessible
              only via its direct private link and can be protected with a 4-digit passcode.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-rose-100 py-10 text-center px-4 bg-white">
        <p className="font-display text-lg font-semibold text-slate-900">
          Magical Moments Studio
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Romantic Memories · Wedding Suites · Birthday Celebrations · VIP Parties
        </p>
      </footer>
    </div>
  );
};

export default HomePage;
