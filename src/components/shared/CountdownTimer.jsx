import { useCountdown } from '../../utils/calendar';

const THEME_STYLES = {
  wedding: {
    box: 'bg-[#fffdf9]/90 border border-[#dec29b]/60 text-[#5e3c27] shadow-lg',
    number: 'font-display text-3xl sm:text-4xl font-semibold text-[#8b5831]',
    label: 'text-[11px] uppercase tracking-[0.2em] text-[#a8703b]',
  },
  birthday: {
    box: 'bg-white/10 backdrop-blur-md border border-amber-300/30 text-white shadow-xl',
    number: 'font-display text-3xl sm:text-4xl font-bold text-amber-300',
    label: 'text-[11px] uppercase tracking-[0.2em] text-rose-200/80',
  },
  party: {
    box: 'bg-zinc-900/80 backdrop-blur-md border border-fuchsia-500/30 text-white shadow-[0_0_25px_rgba(217,70,239,0.15)]',
    number: 'font-modern text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-amber-300',
    label: 'text-[11px] uppercase tracking-[0.2em] text-zinc-400',
  },
  romantic: {
    box: 'glass-effect border border-rose-200/70 text-rose-900 shadow-lg',
    number: 'font-display text-3xl sm:text-4xl font-bold text-rose-600',
    label: 'text-[11px] uppercase tracking-[0.2em] text-rose-500/80',
  },
};

const CountdownTimer = ({ targetDate, theme = 'wedding', pastLabel = 'The Celebration Is Here' }) => {
  const { days, hours, minutes, seconds, isPast } = useCountdown(targetDate);
  const styles = THEME_STYLES[theme] || THEME_STYLES.wedding;

  if (!targetDate) return null;

  if (isPast) {
    return (
      <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium tracking-wide ${styles.box}`}>
        <span>{pastLabel}</span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Mins', value: minutes },
    { label: 'Secs', value: seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-lg mx-auto">
      {units.map((u) => (
        <div key={u.label} className={`rounded-2xl py-3.5 px-2 sm:px-4 text-center ${styles.box}`}>
          <div className={styles.number}>
            {String(u.value).padStart(2, '0')}
          </div>
          <div className={`mt-1 ${styles.label}`}>{u.label}</div>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
