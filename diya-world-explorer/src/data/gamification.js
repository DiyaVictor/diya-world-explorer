// XP economy, explorer ranks, achievement badges, secret locations & rare discoveries.
export const XP = {
  visitDestination: 100,
  collectSouvenir: 40,
  openBlueprint: 25,
  useGlobe: 40,
  openPassport: 20,
  worldComplete: 150,
  allSouvenirs: 120,
  secretFound: 75,
  rareDiscovery: 120,
};

// Rank thresholds (XP -> title). Evaluated highest-first.
export const RANKS = [
  { min: 0, title: 'Tourist' },
  { min: 150, title: 'Backpacker' },
  { min: 350, title: 'Wayfarer' },
  { min: 600, title: 'Globetrotter' },
  { min: 900, title: 'Pathfinder' },
  { min: 1200, title: 'Voyager Elite' },
  { min: 1500, title: 'Legend of the Atlas' },
];

export function rankFor(xp) {
  let r = RANKS[0].title;
  for (const { min, title } of RANKS) if (xp >= min) r = title;
  return r;
}

// Achievement badge definitions (unlocked imperatively from the game state).
export const BADGES = {
  navigator: { icon: '🧭', title: 'Navigator', desc: 'Used the globe to fly somewhere', xp: 40 },
  blueprint: { icon: '📐', title: 'Architect', desc: 'Opened a project blueprint', xp: 25 },
  passport: { icon: '📔', title: 'Documented', desc: 'Opened your passport', xp: 20 },
  collector: { icon: '🎒', title: 'Master Collector', desc: 'Collected all six souvenirs', xp: 120 },
  world: { icon: '🌍', title: 'World Complete', desc: 'Visited all six destinations', xp: 150 },
  konami: { icon: '🕹️', title: 'First Class Upgrade', desc: 'The old codes still work', xp: 50 },
  name: { icon: '💫', title: 'Magic Word', desc: 'You typed the explorer\u2019s name', xp: 50 },
  stargazer: { icon: '✦', title: 'Stargazer', desc: 'Found the lonely star', xp: 50 },
  nightowl: { icon: '🦉', title: 'Night Owl', desc: 'Exploring after midnight', xp: 75 },
  cartographer: { icon: '🗺️', title: 'Cartographer', desc: 'Discovered every secret location', xp: 120 },
};

// Secret locations: hidden hotspots inside sections. Finding all -> Cartographer.
export const SECRET_LOCATIONS = ['tokyo-koi', 'paris-cat', 'iceland-puffin'];

// The collectible souvenir order mirrors the destinations.
export const SOUVENIR_ORDER = ['tokyo', 'newyork', 'paris', 'singapore', 'safari', 'iceland'];

// Total collectibles used for the world-completion %:
// 6 stamps + 6 souvenirs + 4 headline achievements.
export const COMPLETION_TOTAL = 16;
