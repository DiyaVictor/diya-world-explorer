import { useGame } from '../state/GameContext.jsx';
import { burst } from '../lib/burst.js';

export default function Footer() {
  const game = useGame();
  return (
    <footer>
      <div className="f-logo">&lt;AD&gt;</div>
      <nav aria-label="Footer">
        <a href="#hero">DEPARTURE</a><a href="#tokyo">TOKYO</a><a href="#newyork">NEW YORK</a>
        <a href="#paris">PARIS</a><a href="#singapore">SINGAPORE</a><a href="#safari">SAVANNA</a><a href="#iceland">ICELAND</a>
      </nav>
      <p>
        Filmed on location across six time zones, with React Three Fiber &amp; GSAP.{' '}
        <span id="egg-hint" title="psst… try the Konami code" onClick={(e) => { game.badge('stargazer'); burst(e.clientX, e.clientY, 20); }}>✦</span>
      </p>
      <p className="fine">© 2026 Ansley Diya. All Rights Reserved. No part of this website may be reproduced without permission. · <a href="https://diyavictor.github.io/terms.html">Terms of Use</a></p>
    </footer>
  );
}
