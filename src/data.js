export const ARTIST = 'Yabesh Thapa';
export const ALBUM = 'GhaamChhaya';

export const VIDEO_SRC =
  'https://classxpresentation.s3.ap-southeast-1.amazonaws.com/ghaam_chhaya_intro.mp4';

export const LINKS = {
  shop: 'https://classxpresentation.com/np/shop/product/ghaam-chhaya',
  spotify: 'https://open.spotify.com/album/5HG4L9mvKp4NTyIFDIxFir',
  youtube: 'https://www.youtube.com/watch?v=VyOM8JRWBs0&list=OLAK5uy_np4irQUhmYgBbrQCMjvPbDpbxzdb3_DiM',
  youtubeMusic: 'https://music.youtube.com/playlist?list=OLAK5uy_np4irQUhmYgBbrQCMjvPbDpbxzdb3_DiM',
  appleMusic: 'https://music.apple.com/us/album/ghaamchhaya/1863083571',
  deezer: 'https://www.deezer.com/album/881653582',
  tickets: 'https://events.khalti.com/events/ET26G73RYGGN?sub_event=true',
  instagram: 'https://www.instagram.com/yabush69/',
  threads: 'https://www.threads.com/@yabush69',
  apparel: 'https://www.instagram.com/ghaamchhaya2059/',
  tourPost: 'https://www.instagram.com/p/DerWUepKqUT/',
};

export const PLAYLIST_EMBED =
  'https://www.youtube-nocookie.com/embed/videoseries?list=OLAK5uy_np4irQUhmYgBbrQCMjvPbDpbxzdb3_DiM';

export const LABEL = 'ClassX Presentation';
export const LABEL_URL = 'https://classxpresentation.com/';
export const SITE_URL = 'https://ghaamchhaya.com/';

// [title, duration, featuring]
export const TRACKS = [
  ['Ghaam', '0:38'],
  ['Shital', '3:09'],
  ['Yo Mutu Mero', '2:30'],
  ['Fulbari', '3:18'],
  ['Herai Basai', '0:56'],
  ['Tadha', '3:09', 'Oshin Karki'],
  ['Saat Samundra', '2:52', 'Dechen Phinasa'],
  ['Laijau Hai Timro Ghar', '3:47', 'Bizen'],
  ['Sun Chaadi', '2:44', 'Bizen & Bidhan and Zanrix'],
  ['Smoothala', '2:07', 'SNJV'],
  ['Ekkasi', '2:54', 'pozod'],
  ['Bagirana Deu', '3:17', 'Mallika Gurung & SNJV'],
  ['Mutu Bhari', '2:06', 'Sneha'],
  ['Birami', '2:21'],
  ['K Hunthyo Hola (Interlude)', '2:10'],
  ['Firfirey', '4:16'],
  ['GhaamChhaya', '4:06'],
  ['Halkhabar', '2:56'],
  ['Bhanu Kasari Ma', '2:36'],
  ['Bhana Bhana', '3:12', 'Bizen'],
  ['Untitled', '2:49'],
  ['Muskuraye', '2:53'],
  ['24 Ghanta', '2:35', 'Oshin Karki'],
  ['Timi Chau Ta Ma Chu', '4:19'],
  ['Chhaya', '2:44'],
].map(([title, duration, feat], i) => ({ n: i + 1, title, duration, feat }));

export const TOUR_NAME = 'GhaamChhaya Nepal Tour 2026';
export const TOUR_SPONSOR = 'Xtreme Energy Drink';

// date: YYYY-MM-DD (Nepal time). time: 24h local start. venue: null = TBA. price: [min, max] NPR.
export const SHOWS = [
  { date: '2026-11-21', time: '17:00', city: 'Chitwan', venue: 'Campa Chaur, Narayangarh', price: [500, 1000], tickets: 'https://events.khalti.com/events/ET2642FJU2YU' },
  { date: '2026-12-05', time: '17:00', city: 'Butwal', venue: 'BICC', price: [500, 1500], tickets: 'https://events.khalti.com/events/ET263ZFA3BLZ' },
  { date: '2026-12-12', time: '17:00', city: 'Itahari', venue: null, price: [500, 1500], tickets: 'https://events.khalti.com/events/ET26CNQNPJ5C' },
  { date: '2026-12-18', time: '17:00', city: 'Pokhara', venue: null, price: [500, 1500], tickets: 'https://events.khalti.com/events/ET26HPA87397' },
  { date: '2026-12-24', time: '17:00', city: 'Kathmandu', venue: null, price: [500, 2500], tickets: 'https://events.khalti.com/events/ET264AC8FHEH' },
].map((s) => ({ ...s, tickets: s.tickets ?? LINKS.tickets }));
