import DestHead from './DestHead.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Souvenir from '../components/Souvenir.jsx';
import { experience } from '../data/experience.js';
import { achievements } from '../data/achievements.js';
import { certifications } from '../data/certifications.js';

// Singapore — Career & Achievements (experience + trophies + certs).
export default function Singapore() {
  const certs = [...certifications, ...certifications]; // duplicate for seamless marquee
  return (
    <section id="singapore" className="dest" data-dest-section="singapore" aria-label="Singapore — career and achievements">
      <Souvenir dest="singapore" style={{ top: '1.5rem', right: '8%' }} />
      <DestHead stamp="VISA · SIN" title="The Career Skyline">
        Supertrees and shipping lanes — <i>where the work gets delivered.</i> The professional flight log, plus the trophy cabinet.
      </DestHead>

      <div className="flightlog">
        {experience.map((x) => (
          <TiltCard key={x.role + x.org} className="leg rv">
            <span className="when">{x.when}{x.current && <span className="live-dot" title="Currently here" />}</span>
            <h3>{x.role}</h3>
            <div className="org">{x.org} · {x.place}</div>
            <ul>{x.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
          </TiltCard>
        ))}
      </div>

      <h3 className="sub-head rv">The Trophy Cabinet</h3>
      <div className="trophy-grid">
        {achievements.map((a) => (
          <TiltCard key={a.title} className="holo trophy rv">
            <span className="ico">{a.icon}</span>
            <div><h3>{a.title}</h3><p>{a.note}</p></div>
          </TiltCard>
        ))}
      </div>

      <div className="cert-marquee rv" aria-label="Certifications">
        <div className="cert-track">
          {certs.map((c, i) => <span className="cert" key={i}><b>{c.tag}</b> {c.text}</span>)}
        </div>
      </div>
    </section>
  );
}
