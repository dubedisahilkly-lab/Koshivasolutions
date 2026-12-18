import React, { useState } from 'react';

const services = [
  ['✳', 'AI Automation', 'Automate repetitive tasks, connect your tools and give your team time back.'],
  ['⌘', 'Web Development', 'High-performing websites and web applications designed to turn visitors into customers.'],
  ['↗', 'SEO & Digital Marketing', 'Improve search visibility, reach the right audience and grow qualified enquiries.'],
  ['◎', 'Lead Generation', 'Create practical acquisition systems that help your business find and convert prospects.'],
  ['▶', 'AI Video Marketing', 'Produce compelling AI-powered promotional videos and content for digital channels.'],
  ['▦', 'Custom SaaS & Software', 'Purpose-built business software, portals and SaaS products that fit your workflow.'],
  ['◈', 'Mobile App Development', 'Intuitive mobile experiences for your customers, teams and business operations.'],
  ['⌁', 'Data Engineering & ETL', 'Build reliable data pipelines that bring fragmented business data together.'],
  ['▤', 'Data Analytics & Visualisation', 'Turn complex information into clear dashboards, insights and better decisions.'],
  ['＋', 'HRMS & Business Systems', 'Streamline people operations and everyday processes with connected systems.']
];

const steps = [
  ['01', 'Discover', 'We understand your business, audience and the challenge behind the brief.'],
  ['02', 'Plan', 'We define the right solution, practical scope and delivery roadmap.'],
  ['03', 'Create', 'We design, develop and test with clear communication at every stage.'],
  ['04', 'Launch & grow', 'We launch, measure what matters and help you improve over time.']
];

const industries = ['Professional services', 'Retail & e-commerce', 'Real estate & construction', 'Education & coaching', 'Hospitality & restaurants', 'Startups & growing teams'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  async function submitEnquiry(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'We could not send your enquiry. Please try again.');
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Something went wrong. Please try again or email us directly.');
    }
  }

  return <>
    <header className="header">
      <a className="brand" href="#home" aria-label="Koshiva Solutions home"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a>
      <button className="toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        { [['Services','#services'],['Industries','#industries'],['Our approach','#work'],['About','#about']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>) }
        <a className="navcta" href="#contact" onClick={() => setMenuOpen(false)}>Start a project ↗</a>
      </nav>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><i/> TECHNOLOGY · AUTOMATION · DIGITAL GROWTH</div>
          <h1>Make your next move <em>your smartest one.</em></h1>
          <p>We help ambitious businesses work smarter and grow stronger with intelligent technology, thoughtful design and digital solutions built around real goals.</p>
          <div className="actions"><a className="btn primary" href="#contact">Book a free consultation ↗</a><a className="btn quiet" href="#services">Explore what we do ↓</a></div>
          <div className="proofline"><span><b>01</b> Business-first thinking</span><span><b>02</b> Modern technology</span><span><b>03</b> Built to scale</span></div>
        </div>
        <div className="art" aria-label="Abstract digital technology visual"><div className="gridglow"/><div className="orb"/><div className="orbit one"/><div className="orbit two"/><span className="tag t1">AI AUTOMATION</span><span className="tag t2">CONNECTED SYSTEMS</span><span className="tag t3">DIGITAL GROWTH ↗</span><div className="floating-card"><span className="pulse"/> IDEAS INTO IMPACT <b>KS</b></div></div>
        <div className="hero-foot"><span>BASED IN INDIA · WORKING WORLDWIDE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <div className="strip"><div className="wrap stripin"><span>ONE PARTNER FOR YOUR DIGITAL NEXT STEP</span><b>Strategy <i>✳</i> Technology <i>✳</i> Execution</b></div></div>

      <section className="section wrap" id="services">
        <div className="heading"><div><div className="eyebrow">WHAT WE DO</div><h2>Everything you need to <em>move forward.</em></h2></div><p>From your first website to connected business systems, we bring the right capabilities together around your goals.</p></div>
        <div className="cards">{services.map(([icon,title,desc],i)=><article className="card" key={title}><div className="cardtop"><span>{icon}</span><small>{String(i+1).padStart(2,'0')}</small></div><h3>{title}</h3><p>{desc}</p><a href="#contact" onClick={() => {}}>Discuss this service ↗</a></article>)}</div>
      </section>

      <section className="feature" id="about"><div className="wrap featurein">
        <div className="visual"><div className="rings"/><strong>KS</strong><small>IDEAS INTO INTELLIGENT SYSTEMS</small></div>
        <div><div className="eyebrow">WHY KOSHIVA SOLUTIONS</div><h2>Your goals first.<br/><em>Technology with purpose.</em></h2><p>Technology should solve meaningful problems, not add complexity. We combine engineering, creative thinking and a collaborative approach to build solutions that work in the real world.</p><ul><li>✓ Solutions shaped around your business</li><li>✓ Modern, maintainable technology</li><li>✓ Clear communication and collaboration</li><li>✓ A focus on measurable, long-term value</li></ul><a className="textlink" href="#contact">Let's discuss your goals ↗</a></div>
      </div></section>

      <section className="section wrap" id="industries"><div className="heading"><div><div className="eyebrow">WHO WE HELP</div><h2>Designed for the way <em>business works.</em></h2></div><p>We adapt the solution to the people, processes and customers behind each organisation.</p></div><div className="industries">{industries.map((item,i)=><div key={item}><small>{String(i+1).padStart(2,'0')}</small><b>{item}</b><span>↗</span></div>)}</div></section>

      <section className="process" id="work"><div className="wrap"><div className="eyebrow">HOW WE WORK</div><h2>From first conversation <em>to real progress.</em></h2><p className="process-intro">A straightforward, collaborative process keeps every project focused and moving.</p><div className="steps">{steps.map(([number,title,desc])=><article key={number}><small>{number}</small><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>

      <section className="wrap contact" id="contact"><div className="contactbox">
        <div className="contact-copy"><div className="eyebrow">HAVE A PROJECT IN MIND?</div><h2>Let's turn your idea <em>into action.</em></h2><p>Tell us a little about your project. Our team will review your enquiry and get back to you to discuss the next step.</p><div className="contact-promise"><span>✳</span><div><b>A real conversation, not a sales script.</b><small>We’ll understand your needs before suggesting a solution.</small></div></div><a className="email" href="mailto:koshivasolutions@gmail.com">koshivasolutions@gmail.com ↗</a></div>
        <form onSubmit={submitEnquiry}>
          <div className="form-heading"><b>Tell us about your project</b><small>Fields marked * are required.</small></div>
          <label>Your name *<input name="name" required maxLength="100" autoComplete="name" placeholder="Your full name"/></label>
          <label>Work email *<input name="email" type="email" required maxLength="160" autoComplete="email" placeholder="you@company.com"/></label>
          <label>What do you need? *<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map(s=><option key={s[1]}>{s[1]}</option>)}<option>Not sure yet — need guidance</option></select></label>
          <label>Estimated budget<select name="budget" defaultValue="Not decided"><option>Not decided</option><option>Under $1,000</option><option>$1,000–$5,000</option><option>$5,000–$15,000</option><option>$15,000+</option></select></label>
          <label className="full">Project details *<textarea name="details" rows="4" required minLength="10" maxLength="4000" placeholder="What would you like to build, improve or achieve?"/></label>
          <div className="form-trap" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex="-1" autoComplete="off"/></label></div>
          <button className="btn primary submit-btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending enquiry…' : 'Send project enquiry ↗'}</button>
          {status === 'success' && <p className="form-success" role="status">✓ Thank you! Your enquiry has been sent successfully. We’ll be in touch soon.</p>}
          {status === 'error' && <p className="form-error" role="alert">{error} You can also email us at <a href="mailto:koshivasolutions@gmail.com">koshivasolutions@gmail.com</a>.</p>}
          <small className="privacy-note">Your details will only be used to respond to your enquiry.</small>
        </form>
      </div></section>
    </main>

    <footer><div className="wrap footmain"><a className="brand" href="#home"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a><p>Technology that moves<br/>your business forward.</p><div><a href="#services">Services</a><a href="#about">About</a><a href="#work">Our approach</a><a href="#contact">Contact</a></div></div><div className="wrap footbottom"><span>© {new Date().getFullYear()} Koshiva Solutions. All rights reserved.</span><span>Built for what comes next. ✳</span></div></footer>
  </>;
}
