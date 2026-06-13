import DestHead from './DestHead.jsx';
import Mission from '../components/Mission.jsx';
import Souvenir from '../components/Souvenir.jsx';
import { flagshipProjects } from '../data/projects.js';

// New York — Projects & Innovation (flagship expeditions).
export default function NewYork() {
  return (
    <section id="newyork" className="dest" data-dest-section="newyork" aria-label="New York — flagship projects">
      <Souvenir dest="newyork" style={{ top: '1.5rem', right: '8%' }} />
      <DestHead stamp="VISA · NYC" title="The Innovation District">
        Rain on glass towers, ideas shipping at 3 a.m. — <i>the flagship builds.</i> Each expedition unlocks as you approach; open a blueprint to inspect the architecture.
      </DestHead>
      <div className="mission-grid">
        {flagshipProjects.map((p) => <Mission key={p.title} project={p} />)}
      </div>
    </section>
  );
}
