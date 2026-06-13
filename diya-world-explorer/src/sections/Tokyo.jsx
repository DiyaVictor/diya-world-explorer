import DestHead from './DestHead.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Counter from '../components/Counter.jsx';
import SkillBar from '../components/SkillBar.jsx';
import Souvenir from '../components/Souvenir.jsx';
import Secret from '../components/Secret.jsx';
import { education } from '../data/education.js';
import { skillGroups } from '../data/skills.js';

// Tokyo — Learning & Growth (education + skills).
export default function Tokyo() {
  return (
    <section id="tokyo" className="dest" data-dest-section="tokyo" aria-label="Tokyo — education and skills">
      <Souvenir dest="tokyo" style={{ top: '1.5rem', right: '8%' }} />
      <Secret id="tokyo-koi" label="A koi pond beneath the torii" accent="#ff6b8a" style={{ bottom: '1rem', left: '4%' }}>🌀</Secret>
      <DestHead stamp="VISA · TYO" title="The Dojo of Learning">
        Under neon and cherry blossoms, every skill here was earned rep by rep — <i>the academy years and the training that followed.</i>
      </DestHead>

      <div className="edu-grid">
        {education.map((e) => (
          <TiltCard key={e.school} className="holo edu rv">
            <span className="when">{e.when}</span>
            <h3>{e.school}</h3>
            <div className="where">{e.place}</div>
            <p>{e.detail}</p>
            <div className="score-row">
              {e.scores.map((s) => (
                <div className="score" key={s.label}>
                  <Counter to={s.value} decimals={s.decimals || 0} suffix={s.suffix || ''} />
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
            <ul>{e.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </TiltCard>
        ))}
      </div>

      <h3 className="sub-head rv">The Training Hall — Skills</h3>
      <div className="skill-cols">
        {skillGroups.map((g) => (
          <TiltCard key={g.title} className="skill-col rv">
            <h3>{g.title}</h3>
            {g.skills.map((s) => <SkillBar key={s.name} name={s.name} level={s.level} />)}
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
