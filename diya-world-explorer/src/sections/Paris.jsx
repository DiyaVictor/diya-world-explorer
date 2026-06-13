import DestHead from './DestHead.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Souvenir from '../components/Souvenir.jsx';
import Secret from '../components/Secret.jsx';
import { articles } from '../data/articles.js';

// Paris — Creativity & Writing (published TEDx essays).
export default function Paris() {
  return (
    <section id="paris" className="dest" data-dest-section="paris" aria-label="Paris — published writing">
      <Souvenir dest="paris" style={{ top: '1.5rem', right: '8%' }} />
      <Secret id="paris-cat" label="A café cat asleep on a windowsill" accent="#e9c87e" style={{ top: '2.5rem', left: '3%' }}>🐈</Secret>
      <DestHead stamp="VISA · CDG" title="Le Salon des Mots">
        A café table at golden hour, ink drying on the page — <i>essays published as Content Writer for TEDxMVJCE.</i>
      </DestHead>
      <div className="tx-grid">
        {articles.map((a) => (
          <TiltCard key={a.title} className="tx rv">
            <span className="date">{a.date}</span>
            <h3>{a.title}</h3>
            <p><span className="drop">{a.drop}</span>{a.excerpt}</p>
            <a href={a.url} target="_blank" rel="noopener noreferrer">READ THE ESSAY ↗</a>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
