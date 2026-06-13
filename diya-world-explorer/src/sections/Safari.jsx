import DestHead from './DestHead.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Counter from '../components/Counter.jsx';
import Mission from '../components/Mission.jsx';
import Souvenir from '../components/Souvenir.jsx';
import { profile } from '../data/profile.js';
import { fieldProjects } from '../data/projects.js';

// The Savanna — Adventure & Exploration (about + experimental field projects).
export default function Safari() {
  return (
    <section id="safari" className="dest" data-dest-section="safari" aria-label="Savanna — explorer profile and field expeditions">
      <Souvenir dest="safari" style={{ top: '1.5rem', right: '8%' }} />
      <DestHead stamp="VISA · MARA" title="Field Notes of an Explorer">
        Wide horizons and untracked ground — <i>who I am, and the experimental expeditions that built my instincts.</i>
      </DestHead>

      <div className="about-grid" style={{ marginBottom: '2.6rem' }}>
        <TiltCard className="holo about-copy rv">
          {profile.summary.map((p, i) => <p key={i}>{p}</p>)}
          <div className="chip-row">{profile.highlightChips.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
        </TiltCard>
        <div className="stat-grid">
          {profile.stats.map((s) => (
            <TiltCard key={s.label} className="stat rv">
              <div className="num"><Counter to={s.value} decimals={s.decimals || 0} suffix={s.suffix || ''} /></div>
              <div className="lab">{s.label}</div>
            </TiltCard>
          ))}
        </div>
      </div>

      <h3 className="sub-head rv">Off-Road Expeditions — Experimental Builds</h3>
      <div className="mission-grid">
        {fieldProjects.map((p) => <Mission key={p.title} project={p} />)}
      </div>
    </section>
  );
}
