// The six real-world destinations. Each maps a region of the career to a place,
// with coordinates (for the globe), accent palette, weather and ambient audio profile,
// and the transition vehicle used to ARRIVE here from the previous stop.
export const DESTINATIONS = [
  {
    id: 'tokyo', name: 'Tokyo', country: 'Japan',
    theme: 'Learning & Growth', lat: 35.6762, lng: 139.6503,
    tz: 'Asia/Tokyo', weatherLabel: '🌸 Sakura drift · 18°C', stop: 1,
    accent: '#ff6b8a', accentSoft: 'rgba(255,107,138,0.14)',
    weather: 'sakura', audio: 'sakura', vehicle: 'plane',
    souvenir: { icon: '🏮', name: 'Paper lantern' },
    stampIcon: '⛩️',
  },
  {
    id: 'newyork', name: 'New York', country: 'USA',
    theme: 'Projects & Innovation', lat: 40.7128, lng: -74.006,
    tz: 'America/New_York', weatherLabel: '🌧️ Light rain · 11°C', stop: 2,
    accent: '#6aa7ff', accentSoft: 'rgba(106,167,255,0.13)',
    weather: 'rain', audio: 'rain', vehicle: 'train',
    souvenir: { icon: '☕', name: 'Bodega coffee' },
    stampIcon: '🗽',
  },
  {
    id: 'paris', name: 'Paris', country: 'France',
    theme: 'Creativity & Writing', lat: 48.8566, lng: 2.3522,
    tz: 'Europe/Paris', weatherLabel: '🌇 Golden dusk · 16°C', stop: 3,
    accent: '#e9c87e', accentSoft: 'rgba(233,200,126,0.14)',
    weather: 'bokeh', audio: 'bokeh', vehicle: 'ship',
    souvenir: { icon: '🖋️', name: 'Fountain pen' },
    stampIcon: '🗼',
  },
  {
    id: 'singapore', name: 'Singapore', country: 'Singapore',
    theme: 'Career & Achievements', lat: 1.3521, lng: 103.8198,
    tz: 'Asia/Singapore', weatherLabel: '🌴 Tropical night · 28°C', stop: 4,
    accent: '#3fd9a0', accentSoft: 'rgba(63,217,160,0.13)',
    weather: 'fireflies', audio: 'fireflies', vehicle: 'helicopter',
    souvenir: { icon: '🌺', name: 'Orchid' },
    stampIcon: '🦁',
  },
  {
    id: 'safari', name: 'The Savanna', country: 'Maasai Mara, Kenya',
    theme: 'Adventure & Exploration', lat: -1.4931, lng: 35.1436,
    tz: 'Africa/Nairobi', weatherLabel: '🌅 Heat haze · 33°C', stop: 5,
    accent: '#ff9d4d', accentSoft: 'rgba(255,157,77,0.14)',
    weather: 'dust', audio: 'dust', vehicle: 'jeep',
    souvenir: { icon: '🧭', name: 'Brass compass' },
    stampIcon: '🦒',
  },
  {
    id: 'iceland', name: 'Iceland', country: 'Reykjavík',
    theme: 'Future Vision & Ambitions', lat: 64.1466, lng: -21.9426,
    tz: 'Atlantic/Reykjavik', weatherLabel: '❄️ Aurora clear · −2°C', stop: 6,
    accent: '#79dcec', accentSoft: 'rgba(121,220,236,0.13)',
    weather: 'snow', audio: 'snow', vehicle: 'portal',
    souvenir: { icon: '❄️', name: 'Glacier shard' },
    stampIcon: '🌋',
  },
];

export const DEST_ORDER = DESTINATIONS.map((d) => d.id);
export const DEST_MAP = Object.fromEntries(DESTINATIONS.map((d) => [d.id, d]));
export const HERO_ACCENT = '#d9b36a';

export function destByIndex(i) {
  return DESTINATIONS[Math.max(0, Math.min(DESTINATIONS.length - 1, i))];
}
