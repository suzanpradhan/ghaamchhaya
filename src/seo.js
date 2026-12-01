// Schema.org JSON-LD built from data.js, injected into index.html at build time.
import {
  ARTIST, ALBUM, LABEL, LABEL_URL, SITE_URL, LINKS, TRACKS, TOUR_NAME, SHOWS,
} from './data.js';
import { showStart } from './tour.js';

const SHOW_LENGTH_MS = 5 * 3600000;
const POSTER = `${SITE_URL}og_ghaamchhaya_tour.jpg`;
const COVER = `${SITE_URL}images/album/ghaamchhaya-cover.jpg`;

// "2026-12-05T17:00:00+05:45" — keep the Nepal offset rather than converting to UTC.
const npt = (d) => {
  const local = new Date(d.getTime() + (5 * 60 + 45) * 60000);
  return local.toISOString().replace(/\.\d{3}Z$/, '+05:45');
};

const isoDuration = (mmss) => {
  const [m, s] = mmss.split(':').map(Number);
  return `PT${m}M${s}S`;
};

const artist = {
  '@type': 'Person',
  '@id': `${SITE_URL}#artist`,
  name: ARTIST,
  url: SITE_URL,
  sameAs: [LINKS.instagram, LINKS.threads],
};

const organizer = { '@type': 'Organization', name: LABEL, url: LABEL_URL };

const event = (s) => {
  const start = showStart(s);
  const [low, high] = s.price;
  return {
    '@type': 'MusicEvent',
    name: `${ARTIST} – ${TOUR_NAME} (${s.city})`,
    description: `${ARTIST} performs songs from his debut album ${ALBUM} live in ${s.city}.`,
    startDate: npt(start),
    endDate: npt(new Date(start.getTime() + SHOW_LENGTH_MS)),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: s.venue ? `${s.venue}, ${s.city}` : `${s.city} (venue to be announced)`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: s.city,
        addressCountry: 'NP',
      },
    },
    image: [POSTER],
    performer: { '@id': artist['@id'] },
    organizer,
    offers: {
      '@type': 'AggregateOffer',
      url: s.tickets,
      priceCurrency: 'NPR',
      lowPrice: low,
      highPrice: high,
      availability: 'https://schema.org/InStock',
    },
  };
};

const album = {
  '@type': 'MusicAlbum',
  '@id': `${SITE_URL}#album`,
  name: ALBUM,
  alternateName: ['घामछाया', 'Ghaam Chhaya'],
  byArtist: { '@id': artist['@id'] },
  image: COVER,
  url: `${SITE_URL}#album`,
  numTracks: TRACKS.length,
  albumProductionType: 'https://schema.org/StudioAlbum',
  albumReleaseType: 'https://schema.org/AlbumRelease',
  sameAs: [LINKS.spotify, LINKS.appleMusic, LINKS.youtubeMusic, LINKS.deezer],
  track: {
    '@type': 'ItemList',
    numberOfItems: TRACKS.length,
    itemListElement: TRACKS.map((t) => ({
      '@type': 'ListItem',
      position: t.n,
      item: {
        '@type': 'MusicRecording',
        name: t.feat ? `${t.title} (feat. ${t.feat})` : t.title,
        duration: isoDuration(t.duration),
      },
    })),
  },
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}#website`,
  name: ALBUM,
  alternateName: 'घामछाया',
  url: SITE_URL,
  inLanguage: 'en',
};

export function jsonLd(now = Date.now()) {
  // Past shows drop out on the next build; Google ignores ended events anyway.
  const shows = SHOWS.filter((s) => showStart(s).getTime() + SHOW_LENGTH_MS > now);
  return {
    '@context': 'https://schema.org',
    '@graph': [website, artist, album, ...shows.map(event)],
  };
}

export function sitemap(today = new Date().toISOString().slice(0, 10)) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}
