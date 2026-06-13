import { useRef, useMemo, useEffect } from 'react';
import ExplorerCanvas from './scenes/ExplorerCanvas.jsx';
import Hud from './components/Hud.jsx';
import Itinerary from './components/Itinerary.jsx';
import Toasts from './components/Toasts.jsx';
import Passport from './components/Passport.jsx';
import DestinationGate from './sections/DestinationGate.jsx';
import Hero from './sections/Hero.jsx';
import Tokyo from './sections/Tokyo.jsx';
import NewYork from './sections/NewYork.jsx';
import Paris from './sections/Paris.jsx';
import Singapore from './sections/Singapore.jsx';
import Safari from './sections/Safari.jsx';
import Iceland from './sections/Iceland.jsx';
import Footer from './sections/Footer.jsx';
import { CITY_ART } from './components/CityArt.jsx';
import { DESTINATIONS } from './data/destinations.js';
import { createAudioEngine } from './lib/audio.js';
import { useScrollProgress } from './hooks/useScrollProgress.js';
import { useActiveDestination } from './hooks/useActiveDestination.js';
import { useReveal } from './hooks/useReveal.js';
import { useEasterEggs } from './hooks/useEasterEggs.js';
import { useFlyTo } from './hooks/useFlyTo.js';
import { useGame } from './state/GameContext.jsx';

const SECTIONS = { tokyo: Tokyo, newyork: NewYork, paris: Paris, singapore: Singapore, safari: Safari, iceland: Iceland };

export default function App() {
  const game = useGame();
  const audio = useMemo(() => createAudioEngine(), []);
  const weatherRef = useRef(null);
  const rootRef = useRef(null);
  const { progress, getProgress } = useScrollProgress();

  // wire global systems
  useActiveDestination(audio, { set: (m) => weatherRef.current?.set(m) });
  useReveal(rootRef);
  useEasterEggs();
  useFlyTo();

  // XP/HUD progress bar width along the top
  useEffect(() => {
    document.documentElement.style.setProperty('--scroll', `${progress * 100}%`);
  }, [progress]);

  // welcome toast once the app boots
  useEffect(() => {
    const onBoot = () => game.emit({ kind: 'info', icon: '🛫', title: 'NOW BOARDING', desc: 'Six destinations ahead. Stamp your passport, collect souvenirs.' });
    window.addEventListener('explorer:boot', onBoot);
    return () => window.removeEventListener('explorer:boot', onBoot);
  }, [game]);

  return (
    <div ref={rootRef}>
      {/* fixed atmosphere layers */}
      <div id="sky" aria-hidden="true" />
      <div id="aurora" aria-hidden="true" />
      <div id="xp-bar" aria-hidden="true" style={{ width: `${progress * 100}%` }} />

      {/* fixed 3D world */}
      <ExplorerCanvas getProgress={getProgress} weatherRef={weatherRef} />

      {/* HUD + chrome */}
      <a className="skip-link" href="#tokyo">Skip to content</a>
      <Hud audio={audio} />
      <Itinerary />
      <Toasts />
      <Passport />

      {/* scrollable content */}
      <main>
        <Hero />
        {DESTINATIONS.map((d) => {
          const Section = SECTIONS[d.id];
          const Art = CITY_ART[d.id];
          return (
            <div key={d.id}>
              <DestinationGate dest={d} art={<Art />} />
              <Section />
            </div>
          );
        })}
        <Footer />
      </main>
    </div>
  );
}
