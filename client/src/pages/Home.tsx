import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Globe2,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Quote,
  Send,
  Sparkles,
  Target,
  Users,
  X,
  Youtube,
} from 'lucide-react';

const asset = (path: string) => `${import.meta.env.BASE_URL}images/${path}`;


const pathways = [
  {
    number: '01',
    label: 'Personal Growth',
    title: "Become Someone You'd Look Up To.",
    copy: 'Learn how to communicate your ideas, lead a team, handle rejection without questioning your entire existence, stay curious, and actually trust your abilities.',
    icon: Users,
    accent: 'purple',
  },
  {
    number: '02',
    label: 'Global Opportunities',
    title: "The World Is Bigger Than Your Classroom.",
    copy: "Summer programs, scholarships, research opportunities, competitions, and international experiences — brought closer, so you spend less time searching and more time discovering.",
    icon: Globe2,
    accent: 'yellow',
  },
  {
    number: '03',
    label: 'Clear Roadmaps',
    title: 'So... Where Do I Even Start?',
    copy: 'Our roadmaps help you cut through the noise, understand what you need, and find a starting point that actually makes sense. No unnecessary complexity. Just a clearer way forward.',
    icon: Target,
    accent: 'navy',
  },
  {
    number: '04',
    label: 'Profile Building',
    title: 'Give Your Potential a Paper Trail.',
    copy: "Learn how to present your experiences, communicate your strengths, build your profile, and tell your story without trying to become someone you're not.",
    icon: Sparkles,
    accent: 'purple',
  },
];

const faqs = [
  ['What even is Dear Future Luminary?', 'Think of it as the older sibling many of us wish we had: a place where students can discover opportunities, learn how to apply for them, and realise that people like us can do incredible things too.'],
  ['Who is this for?', 'If you have ever searched for a fully funded summer program, wondered where to start, or felt like everyone else knew something you did not — congratulations. You are one of us.'],
  ['Is this really free?', 'Yep. Actually free. No hidden fees. No pay-to-unlock-the-good-stuff energy.'],
  ['I feel lost. Where do I even start?', 'Start anywhere — the opportunities, the guides, or the roadmaps. Nobody has life figured out at 17. Or 18. Or, honestly, ever.'],
  ["I'm not extraordinary enough for these opportunities.", 'Respectfully... says who? Most students you admire started with zero awards, zero connections, and a lot of self-doubt. Apply anyway.'],
  ['Can I suggest opportunities or resources?', 'Please do. This is not supposed to be a one-person mission. If you have found something amazing, we would love to hear about it.'],
];

const programs = [
  ['AFS Intercultural Programs', 'afs.png'],
  ['Kode With Klossy', 'kode_with_klossy.png'],
  ['Stanford Code in Place', 'stanford_code_in_place.png'],
  ['UNICEF', 'unicef.png'],
  ['Soliya', 'soliya.png'],
  ['NASA Space Apps Challenge', 'nasa_space_apps.png'],
  ['Climate Olympiad', 'climate_olympiad.png'],
  ['Girls Who Code', 'girls_who_code.png'],
];

function SectionKicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`section-kicker ${light ? 'section-kicker--light' : ''}`}>{children}</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [contactSent, setContactSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
    event.currentTarget.style.setProperty('--hero-x', `${x}px`);
    event.currentTarget.style.setProperty('--hero-y', `${y}px`);
  };

  const resetHeroPointer = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--hero-x', '0px');
    event.currentTarget.style.setProperty('--hero-y', '0px');
  };

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max ? window.scrollY / max : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const submitContact = async (event: FormEvent) => {
    event.preventDefault();
    try {
      const response = await fetch('https://formspree.io/f/xqaqankn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setForm({ name: '', email: '', message: '' });
        setContactSent(true);
      }
    } catch {
      setContactSent(true);
    }
  };

  return (
    <main className="site-shell">
      <div className="progress-line" style={{ transform: `scaleX(${scrollProgress})` }} />
      <header className="site-nav">
        <a className="brand" href="#top" aria-label="Dear Future Luminary home">
          <img src={asset("dear.future.luminary.logo.svg.svg")} alt="" />
          <span>Dear Future Luminary</span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#pathways" onClick={() => setMenuOpen(false)}>Explore</a>
          <a href="#founder" onClick={() => setMenuOpen(false)}>The Story</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <button className="nav-cta" onClick={() => { setJoinOpen(true); setMenuOpen(false); }}>Join the movement <ArrowUpRight size={16} /></button>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="top" onPointerMove={handleHeroPointerMove} onPointerLeave={resetHeroPointer}>
        <div className="hero-grid" />
        <div className="hero-content reveal-up">
          <SectionKicker light>For the future that's watching.</SectionKicker>
          <h1>Dear Future<br /><em>Luminary</em></h1>
          <p className="hero-lede">Finding opportunities shouldn't feel like solving a mystery.</p>
          <p className="hero-copy">A place to discover opportunities, explore your interests, build new skills, and figure out what you'd like to do next.</p>
          <div className="hero-actions">
            <a className="button button--yellow" href="#pathways">Explore the platform <ArrowDown size={17} /></a>
            <a className="text-link text-link--light" href="#about">Read our story <ArrowDown size={15} /></a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Dear Future Luminary visual identity">
          <img className="hero-logo" src={asset("dear.future.luminary.logo.svg.svg")} alt="Dear Future Luminary" />
          <div className="hero-orbit" aria-hidden="true">
          <div className="orbit orbit--one" /><div className="orbit orbit--two" />
          <div className="hero-orb"><span>DFL</span></div>
          <div className="orb-label orb-label--top">CURIOUS<br /><b>BY DESIGN</b></div>
          <div className="orb-label orb-label--bottom">OPPORTUNITY<br /><b>IS A START</b></div>
          </div>
        </div>
        <div className="hero-footnote"><span>01</span><span>Built by youth, for youth.</span><span>Scroll to explore ↓</span></div>
      </section>

      <section className="intro section" id="about">
        <div className="intro-aside"><SectionKicker>01 / Built from lived experience</SectionKicker><div className="vertical-rule" /><span className="aside-note">The movement is real.</span></div>
        <div className="intro-copy">
          <h2>Built by <span>youth,</span><br />for youth.</h2>
          <p className="lead">There are so many things out there to explore, learn, and apply for. Sometimes, the hardest part is simply knowing where to look.</p>
          <div className="quote-block"><Quote size={28} /><p>“I genuinely needed this when I was younger.”</p><small>— A founder's note</small></div>
          <p>Dear Future Luminary started with a question: why does finding opportunities have to be this hard? So we built the resource we wish we'd found earlier — somewhere students could explore, learn, find opportunities, and feel a little less lost along the way.</p>
        </div>
      </section>

      <section className="pathways section" id="pathways">
        <div className="section-heading section-heading--split"><div><SectionKicker light>02 / Your way in</SectionKicker><h2>Four starting points.<br /><em>Zero pressure.</em></h2></div><p>There's more than one way to build your future. Start wherever you are, and take it from there.</p></div>
        <div className="pathway-list">
          {pathways.map(({ number, label, title, copy, icon: Icon, accent }) => (
            <article className={`pathway pathway--${accent}`} key={number}>
              <div className="pathway-index">{number}</div><div className="pathway-icon"><Icon size={23} /></div>
              <div className="pathway-body"><SectionKicker light>{label}</SectionKicker><h3>{title}</h3><p>{copy}</p><a className="text-link text-link--light" href="#contact">Start here <ArrowUpRight size={15} /></a></div>
              <ArrowUpRight className="pathway-arrow" size={28} />
            </article>
          ))}
        </div>
      </section>

      <section className="founder section" id="founder">
        <div className="founder-image"><div className="image-frame"><img src={asset("our-founder.png")} alt="Malak Emad, founder of Dear Future Luminary" /></div><div className="founder-stamp">ONE<br /><span>STUDENT</span><br />ONE<br /><span>QUESTION</span></div></div>
        <div className="founder-copy"><SectionKicker>03 / The person behind the project</SectionKicker><h2>Hi, I'm<br /><span>Malak.</span></h2><p className="lead">I probably have 15 projects going on, three new ideas, and another opportunity saved for later.</p><p>I've searched. I've asked questions. I've applied. I've been rejected sometimes. I tried again. And eventually, I realised so many students were doing exactly the same thing.</p><p className="founder-highlight">They had the curiosity. They had the ambition. They had the potential. They just needed a better place to start.</p><p>Dear Future Luminary isn't about having everything figured out. It's about giving yourself the chance to figure things out.</p><div className="signature">— Malak Emad</div></div>
      </section>

      <section className="programs section" id="programs">
        <div className="programs-copy"><SectionKicker>Proof it's possible</SectionKicker><h2>Opportunities<br /><span>worth knowing.</span></h2><p>Some experiences teach you a lot, introduce you to amazing people, and open doors you didn't know were there.</p><a className="text-link" href="#contact">Suggest an opportunity <ArrowUpRight size={15} /></a></div>
        <div className="logo-wall">{programs.map(([name, src]) => <div className="logo-tile" key={name}><img src={asset(`logos/${src}`)} alt={name} /></div>)}</div>
      </section>

      <section className="mission section" id="mission"><div className="mission-mark">04</div><div className="mission-main"><SectionKicker>Here's the thing...</SectionKicker><h2>The opportunities<br />are <span>out there.</span></h2><h3>Finding them? That's the plot twist.</h3></div><div className="mission-points"><p><b>01 — No gatekeeping.</b> Found something good? Share it. We're not collecting opportunities like Pokémon cards.</p><p><b>02 — No guesswork.</b> Eligibility, deadlines, requirements. We make things clearer. That's literally the point.</p><p><b>03 — No counting yourself out.</b> Apply. Explore. Learn. Repeat.</p></div></section>

      <section className="faq section" id="faq"><div className="faq-heading"><SectionKicker>05 / Good questions</SectionKicker><h2>Ask away.<br /><span>We yap, respectfully.</span></h2></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${faqOpen === index ? 'faq-item--open' : ''}`} key={question}><button onClick={() => setFaqOpen(faqOpen === index ? null : index)}><span>{question}</span><ChevronDown size={20} /></button>{faqOpen === index && <p>{answer}</p>}</div>)}</div></section>

      <section className="cta section" id="contact"><div className="cta-orb" /><SectionKicker light>One step forward</SectionKicker><h2>Ready to figure out<br /><em>what's next?</em></h2><p>Whatever brought you here, I'm glad you're here.</p><button className="button button--yellow" onClick={() => setJoinOpen(true)}>Join the movement <ArrowUpRight size={17} /></button></section>

      <footer className="footer"><div className="footer-top"><div><a className="brand brand--footer" href="#top"><img src={asset("dear.future.luminary.logo.svg.svg")} alt="" /><span>Dear Future Luminary</span></a><p>For the future that's watching.</p></div><div className="footer-contact">{contactSent ? <div className="success-note"><Sparkles size={20} /> Thanks — we'll be in touch.</div> : <form onSubmit={submitContact}><input required placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /><input required type="email" placeholder="Your email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /><textarea required placeholder="Your message" rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /><button className="text-link text-link--light" type="submit">Send a message <Send size={15} /></button></form>}</div></div><div className="footer-bottom"><span>© 2026 Dear Future Luminary. All rights reserved.</span><span>Supporting SDGs: 4, 8, 10, 17</span><div className="socials"><a href="https://www.instagram.com/dear.future.luminary/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a><a href="https://www.youtube.com/@malak_luminary" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={17} /></a><a href="mailto:dear.future.luminary@gmail.com" aria-label="Email"><Mail size={17} /></a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a></div></div></footer>

      {joinOpen && <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="join-modal"><button className="modal-close" onClick={() => setJoinOpen(false)} aria-label="Close"><X /></button><SectionKicker>Join us</SectionKicker><h2>The movement<br /><span>is growing.</span></h2><p>Choose how you want to be part of the story.</p><a href="https://forms.gle/pLqpSodiuMmB36Ei8" target="_blank" rel="noreferrer" className="modal-option"><span>Apply to join the team</span><ArrowUpRight size={20} /></a><a href="https://forms.gle/1uFr976gMZqtJHcw7" target="_blank" rel="noreferrer" className="modal-option"><span>Become a contributor</span><ArrowUpRight size={20} /></a></div></div>}
    </main>
  );
}
