const TZ = 'Asia/Kathmandu';
const NPT_OFFSET = '+05:45';
const SHOW_LENGTH_MS = 5 * 3600000;

export const showStart = (s) => new Date(`${s.date}T${s.time}:00${NPT_OFFSET}`);

export const isPast = (s, now) => now > showStart(s).getTime() + SHOW_LENGTH_MS;

const fmt = (opts) => new Intl.DateTimeFormat('en-GB', { timeZone: TZ, ...opts });
const dayFmt = fmt({ weekday: 'short' });
const dateFmt = fmt({ day: '2-digit' });
const monthFmt = fmt({ month: 'short' });
const timeFmt = fmt({ hour: 'numeric', minute: '2-digit', hour12: true });

export function showParts(s) {
  const d = showStart(s);
  return {
    weekday: dayFmt.format(d).toUpperCase(),
    day: dateFmt.format(d),
    month: monthFmt.format(d).toUpperCase(),
    time: timeFmt.format(d).toUpperCase(),
  };
}

const npr = new Intl.NumberFormat('en-IN');
export const formatPrice = ([min, max]) => `Rs. ${npr.format(min)} – ${npr.format(max)}`;

const icsStamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const isAppleMobile = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  // iPadOS reports itself as a Mac; touch support gives it away.
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const eventInfo = (s, tourName, artist) => {
  const start = showStart(s);
  return {
    start,
    end: new Date(start.getTime() + SHOW_LENGTH_MS),
    title: `${artist} – ${tourName} (${s.city})`,
    where: [s.venue, s.city, 'Nepal'].filter(Boolean).join(', '),
  };
};

// iPhone/iPad: an .ics file opens straight in the Calendar app.
// Everything else (mostly Android): Google Calendar with the event prefilled.
export function addToCalendar(s, tourName, artist) {
  if (isAppleMobile()) return downloadIcs(s, tourName, artist);

  const { start, end, title, where } = eventInfo(s, tourName, artist);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${icsStamp(start)}/${icsStamp(end)}`,
    location: where,
    details: `Tickets: ${s.tickets}`,
    ctz: TZ,
  });
  window.open(`https://calendar.google.com/calendar/render?${params}`, '_blank', 'noopener');
}

function downloadIcs(s, tourName, artist) {
  const { start, end, title: summary, where } = eventInfo(s, tourName, artist);
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ghaamchhaya.com//tour//EN',
    'BEGIN:VEVENT',
    `UID:${s.date}-${s.city.toLowerCase()}@ghaamchhaya.com`,
    `DTSTAMP:${icsStamp(new Date())}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    `SUMMARY:${summary}`,
    `LOCATION:${where}`,
    `URL:${s.tickets}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `ghaamchhaya-${s.city.toLowerCase()}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
