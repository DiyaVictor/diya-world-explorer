import { useState } from 'react';
import DestHead from './DestHead.jsx';
import TiltCard from '../components/TiltCard.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import Souvenir from '../components/Souvenir.jsx';
import Secret from '../components/Secret.jsx';
import { profile } from '../data/profile.js';
import { useGame } from '../state/GameContext.jsx';

// Iceland — Future Vision & Ambitions (vision statement + contact).
export default function Iceland() {
  const game = useGame();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    const subj = encodeURIComponent(form.subject);
    const body = encodeURIComponent(`Hi Diya,\n\n${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.contact.email}?subject=${subj}&body=${body}`;
    game.badge('name'); // little nod; main email-send badge below
    game.emit({ kind: 'badge', icon: '📨', title: 'TRANSMISSION READY', desc: 'Opening your mail app…' });
  };

  return (
    <section id="iceland" className="dest" data-dest-section="iceland" aria-label="Iceland — future vision and contact">
      <Souvenir dest="iceland" style={{ top: '1.5rem', right: '8%' }} />
      <Secret id="iceland-puffin" label="A puffin peeking from the cliffs" accent="#79dcec" style={{ top: '2.5rem', left: '3%' }}>🐧</Secret>
      <DestHead stamp="VISA · KEF" title="Under the Aurora — What's Next">
        The journey ends where the next one begins.
      </DestHead>

      <TiltCard className="holo vision rv" glow={false}>
        <p>{profile.visionStatement}</p>
      </TiltCard>

      <div className="contact-wrap">
        <TiltCard className="holo rv" glow={false}>
          <h3 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '1.15rem' }}>Open Channels</h3>
          <div className="contact-links">
            <a href={`mailto:${profile.contact.email}`}><span className="ic">MAIL</span> {profile.contact.email}</a>
            <a href={profile.contact.phoneHref}><span className="ic">CALL</span> {profile.contact.phone}</a>
            <a href={profile.contact.linkedin.url} target="_blank" rel="noopener noreferrer"><span className="ic">LNKD</span> {profile.contact.linkedin.label}</a>
            <a href={profile.contact.github.url} target="_blank" rel="noopener noreferrer"><span className="ic">GIT</span> {profile.contact.github.label}</a>
          </div>
        </TiltCard>

        <TiltCard className="rv" glow={false}>
          <form onSubmit={onSubmit} noValidate>
            <div className="row">
              <div><label htmlFor="cf-name">Your Name</label><input id="cf-name" name="name" type="text" required autoComplete="name" value={form.name} onChange={onChange} /></div>
              <div><label htmlFor="cf-mail">Your Email</label><input id="cf-mail" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} /></div>
            </div>
            <label htmlFor="cf-subj">Subject</label>
            <input id="cf-subj" name="subject" type="text" required value={form.subject} onChange={onChange} />
            <label htmlFor="cf-msg">Message</label>
            <textarea id="cf-msg" name="message" required value={form.message} onChange={onChange} />
            <MagneticButton as="button" className="btn btn-primary" type="submit">Send Message →</MagneticButton>
          </form>
        </TiltCard>
      </div>
    </section>
  );
}
