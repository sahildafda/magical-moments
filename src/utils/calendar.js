import { useState, useEffect } from 'react';

/**
 * Custom hook that computes time remaining until an ISO date string.
 */
export const useCountdown = (targetDate) => {
  const calculate = () => {
    if (!targetDate) return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
    const diff = new Date(targetDate).getTime() - Date.now();
    if (Number.isNaN(diff) || diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: diff <= 0 };
    }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      isPast: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculate);

  useEffect(() => {
    setTimeLeft(calculate());
    const timer = setInterval(() => {
      setTimeLeft(calculate());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
};

/**
 * Generates and downloads an .ics calendar file for an event.
 */
export const downloadICS = ({ title, description = '', location = '', startDate, durationHours = 4 }) => {
  if (!startDate) return;
  const start = new Date(startDate);
  if (Number.isNaN(start.getTime())) return;

  const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);
  const formatICSDate = (d) =>
    d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const clean = (str) => String(str || '').replace(/\n/g, '\\n').replace(/,/g, '\\,');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Magical Moments//Digital Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@magicalmoments.app`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    `SUMMARY:${clean(title)}`,
    `DESCRIPTION:${clean(description)}`,
    `LOCATION:${clean(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${(title || 'event').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const buildGoogleMapsUrl = (venue, address) => {
  const query = encodeURIComponent([venue, address].filter(Boolean).join(', '));
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
};
