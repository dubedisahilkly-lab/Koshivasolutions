import React, { useState, useEffect } from 'react';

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
  ['01', 'Discover', 'We learn about your business, customers, goals and the challenge worth solving.'],
  ['02', 'Define', 'We shape the right solution, priorities, scope and a clear project roadmap.'],
  ['03', 'Design & build', 'We turn the plan into a thoughtful experience and dependable technology.'],
  ['04', 'Test & refine', 'We review the details, test real workflows and improve what needs attention.'],
  ['05', 'Launch & support', 'We help you go live and stay available as your business evolves.']
];

const industries = ['Professional services', 'Retail & e-commerce', 'Real estate & construction', 'Education & coaching', 'Hospitality & restaurants', 'Startups & growing teams'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  useEffect(() => {
    const path = window.location.pathname;
    const titles = {
      '/portfolio': ['Portfolio | Koshiva Solutions', 'Explore Koshiva-built products and digital solutions.'],
      '/blog': ['Insights & Blog | Koshiva Solutions', 'Practical insights on business automation, websites and custom software.']
    };
    const [title, description] = titles[path] || ['Koshiva Solutions | Technology That Moves Your Business Forward', 'AI automation, web development and custom software for businesses ready to move forward.'];
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
  }, []);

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

  const pagePath = window.location.pathname;
  if (pagePath === '/portfolio' || pagePath === '/portfolio/') return <PortfolioPage />;
  if (pagePath === '/blog' || pagePath === '/blog/') return <BlogPage />;

  return <>
    <header className="header">
      <a className="brand" href="#home" aria-label="Koshiva Solutions home"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a>
      <button className="toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        { [['Services','#services'],['Portfolio','/portfolio'],['Insights','/blog'],['Our approach','#work'],['About','#about']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>) }
        <a className="navcta" href="#contact" onClick={() => setMenuOpen(false)}>Start a project ↗</a>
      </nav>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><i/> TECHNOLOGY · AUTOMATION · DIGITAL GROWTH</div>
          <h1>Make your next move <em>your smartest one.</em></h1>
          <p>We help ambitious businesses work smarter and grow stronger with intelligent technology, thoughtful design and digital solutions built around real goals.</p>
          <div className="actions"><a className="btn primary" href="#contact">Discuss your project ↗</a><a className="btn quiet" href="/portfolio">Explore our work →</a></div>
          <div className="proofline"><span><b>01</b> Business-first thinking</span><span><b>02</b> Practical innovation</span><span><b>03</b> Built around your goals</span></div>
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

      <section className="work-preview" id="portfolio-preview"><div className="wrap"><div className="heading"><div><div className="eyebrow">SELECTED WORK</div><h2>Ideas made <em>useful.</em></h2></div><p>Explore a product built by Koshiva and see how we turn everyday business challenges into practical digital tools.</p></div><a className="featured-project" href="/portfolio"><div className="project-art"><div className="pilot-window"><div className="pilot-top"><i/><i/><i/><span>PILOT · BILLING</span></div><div className="pilot-stats"><b>Billing</b><b>Inventory</b><b>Udhaari</b></div><div className="pilot-lines"><i/><i/><i/><i/></div></div><span className="project-orbit"/></div><div className="project-info"><small>KOShIVA PRODUCT · BUSINESS SOFTWARE</small><h3>Pilot Billing Software</h3><p>A practical POS and business-management solution designed to bring billing, inventory, customer dues and supplier payments into one workflow.</p><span className="textlink">Explore the product story ↗</span></div></a><div className="work-link"><a className="textlink" href="/portfolio">View portfolio and project approach ↗</a></div></div></section>

      <section className="section wrap" id="industries"><div className="heading"><div><div className="eyebrow">WHO WE HELP</div><h2>Designed for the way <em>business works.</em></h2></div><p>We adapt the solution to the people, processes and customers behind each organisation.</p></div><div className="industries">{industries.map((item,i)=><div key={item}><small>{String(i+1).padStart(2,'0')}</small><b>{item}</b><span>↗</span></div>)}</div></section>

      <section className="process" id="work"><div className="wrap"><div className="eyebrow">HOW WE WORK</div><h2>From first conversation <em>to real progress.</em></h2><p className="process-intro">A straightforward, collaborative process keeps every project focused and moving.</p><div className="steps">{steps.map(([number,title,desc])=><article key={number}><small>{number}</small><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>

      <section className="insights-preview"><div className="wrap"><div className="heading"><div><div className="eyebrow">FROM THE KOSHIVA JOURNAL</div><h2>Ideas for your <em>next step.</em></h2></div><p>Practical perspectives on digital growth, business automation and choosing technology that solves real problems.</p></div><div className="insight-cards"><a href="/blog#automation"><small>BUSINESS AUTOMATION</small><h3>Where should a growing business start with automation?</h3><span>Read article ↗</span></a><a href="/blog#website"><small>WEB DEVELOPMENT</small><h3>What makes a business website turn visits into enquiries?</h3><span>Read article ↗</span></a><a href="/blog#software"><small>BUSINESS SOFTWARE</small><h3>When spreadsheets stop being enough: signs it is time for custom software</h3><span>Read article ↗</span></a></div><div className="work-link"><a className="textlink" href="/blog">Visit the Koshiva journal ↗</a></div></div></section>

      <section className="wrap contact" id="contact"><div className="contactbox">
        <div className="contact-copy"><div className="eyebrow">HAVE A PROJECT IN MIND?</div><h2>Let's turn your idea <em>into action.</em></h2><p>Tell us a little about your project. Our team will review your enquiry and get back to you to discuss the next step.</p><div className="contact-promise"><span>✳</span><div><b>A real conversation, not a sales script.</b><small>We’ll understand your needs before suggesting a solution.</small></div></div><a className="email" href="mailto:koshivasolutions@gmail.com">koshivasolutions@gmail.com ↗</a></div>
        <form onSubmit={submitEnquiry}>
          <div className="form-heading"><b>Tell us about your project</b><small>Fields marked * are required.</small></div>
          <label>Your name *<input name="name" required maxLength="100" autoComplete="name" placeholder="Your full name"/></label>
          <label>Work email *<input name="email" type="email" required maxLength="160" autoComplete="email" placeholder="you@company.com"/></label>
          <label>What do you need? *<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map(s=><option key={s[1]}>{s[1]}</option>)}<option>Not sure yet — need guidance</option></select></label>
          <label className="full">Project details *<textarea name="details" rows="4" required minLength="10" maxLength="4000" placeholder="What would you like to build, improve or achieve?"/></label>
          <div className="form-trap" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex="-1" autoComplete="off"/></label></div>
          <button className="btn primary submit-btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending enquiry…' : 'Send project enquiry ↗'}</button>
          {status === 'success' && <p className="form-success" role="status">✓ Thank you! Your enquiry has been sent successfully. We’ll be in touch soon.</p>}
          {status === 'error' && <p className="form-error" role="alert">{error} You can also email us at <a href="mailto:koshivasolutions@gmail.com">koshivasolutions@gmail.com</a>.</p>}
          <small className="privacy-note">Your details will only be used to respond to your enquiry.</small>
        </form>
      </div></section>
    </main>

    <footer><div className="wrap footer-grid"><div className="footer-brand"><a className="brand" href="/"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a><p>Technology that moves<br/>your business forward.</p><span className="footer-note">Thoughtful technology. Practical impact.</span></div><div className="footer-col"><b>Explore</b><a href="/#services">Services</a><a href="/portfolio">Portfolio</a><a href="/blog">Insights & blog</a><a href="/#about">About Koshiva</a></div><div className="footer-col"><b>What we do</b><a href="/#services">Web & mobile development</a><a href="/#services">AI & automation</a><a href="/#services">Custom software & SaaS</a><a href="/#services">Data & digital growth</a></div><div className="footer-col footer-contact"><b>Start a conversation</b><a href="mailto:koshivasolutions@gmail.com">koshivasolutions@gmail.com ↗</a><a href="/#contact">Request a project consultation</a><span>Kalyani, West Bengal, India</span><span>Working with businesses worldwide</span></div></div><div className="wrap footbottom"><span>© {new Date().getFullYear()} Koshiva Solutions. All rights reserved.</span><span>Privacy-minded. Business-focused. Built for what comes next.</span></div></footer>
  </>;
}


const portfolioProjects = [
  {type:'Client website · Creative studio',title:'CS Cinematics',url:'https://cscinematics.in/',desc:'A cinematic post-production studio website built to let the work lead: featured showreel, selected film archive, service categories, a five-step production process and clear project enquiries.',tags:['Creative studio website','Showreel presentation','Work archive','Service pages'],note:'Website designed and developed by Koshiva Solutions',mark:'CS'},
  {type:'Client website · Woodworking manufacturer',title:'Kamal Woodcraft',url:'https://kamalwoodcraft.in/',desc:'A business website for a Kalyani-based woodworking workshop, presenting its furniture components, custom turning and cutting services, real workshop work, product information and WhatsApp-first quote journey.',tags:['B2B business website','Product catalogue','Workshop gallery','WhatsApp enquiries'],note:'Website designed and developed by Koshiva Solutions',mark:'KW'},
  {type:'Digital platform · Snapkey',title:'Connect',url:'https://connect.snapke.in/',desc:'A dedicated Snapkey web platform project delivered by Koshiva Solutions. Visit the live experience to explore the product.',tags:['Web platform','Snapkey project','Live product'],note:'Platform project · Live website',mark:'C'},
  {type:'Digital platform · Snapkey',title:'Studio',url:'https://studio.snapkey.in/',desc:'A dedicated Snapkey web platform project delivered by Koshiva Solutions. Visit the live experience to explore the product.',tags:['Web platform','Snapkey project','Live product'],note:'Platform project · Live website',mark:'S'},
  {type:'Koshiva product · Business software',title:'Pilot Billing Software',url:null,desc:'A point-of-sale and business operations solution bringing billing, inventory tracking, customer udhaari records and supplier payments into one workflow.',tags:['POS billing','Inventory','Customer dues','Supplier payments'],note:'Koshiva-built product · Product showcase',mark:'P'}
];

function PageHeader(){return <header className="header"><a className="brand" href="/"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a><nav className="nav page-nav"><a href="/#services">Services</a><a href="/portfolio">Portfolio</a><a href="/blog">Insights</a><a className="navcta" href="/#contact">Start a project ↗</a></nav></header>;}
function PageFooter(){return <footer><div className="wrap footer-grid"><div className="footer-brand"><a className="brand" href="/"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a><p>Technology that moves<br/>your business forward.</p></div><div className="footer-col"><b>Explore</b><a href="/#services">Services</a><a href="/portfolio">Portfolio</a><a href="/blog">Insights & blog</a></div><div className="footer-col"><b>Contact</b><a href="mailto:koshivasolutions@gmail.com">koshivasolutions@gmail.com ↗</a><a href="/#contact">Discuss a project</a><span>Kalyani, West Bengal, India</span></div></div><div className="wrap footbottom"><span>© {new Date().getFullYear()} Koshiva Solutions. All rights reserved.</span><span>Technology that moves your business forward.</span></div></footer>;}
function PortfolioPage(){return <><PageHeader/><main className="inner-page wrap"><div className="eyebrow">THE KOSHIVA PORTFOLIO</div><h1>Work that turns <em>ideas into impact.</em></h1><p className="page-lead">A growing collection of products, digital experiences and solutions shaped around real business needs. We value clarity, usefulness and thoughtful execution over empty claims.</p><div className="portfolio-grid">{portfolioProjects.map((p,i)=><article className="portfolio-card" key={p.title}><div className="portfolio-art"><span>KOSHIVA / SELECTED WORK</span><div className="portfolio-symbol">{p.mark}</div><small>{p.type.toUpperCase()}</small></div><div className="portfolio-copy"><small>{p.type.toUpperCase()}</small><h2>{p.title}</h2><p>{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-note">{p.note}</div>{p.url && <a className="textlink portfolio-visit" href={p.url} target="_blank" rel="noreferrer">Visit live project ↗</a>}</div></article>)}</div><section className="portfolio-cta"><div><div className="eyebrow">HAVE A CHALLENGE TO SOLVE?</div><h2>Your project could be <em>the next story.</em></h2><p>Tell us what you are trying to improve. We’ll help you explore a practical digital solution.</p></div><a className="btn primary" href="/#contact">Discuss your project ↗</a></section></main><PageFooter/></>;}
const articles=[
{id:'automation',category:'BUSINESS AUTOMATION',title:'Where should a growing business start with automation?',intro:'Automation works best when it removes friction from a process your team already understands. Start with the repeated tasks that consume time, create avoidable errors or slow down customer response.',points:[['Map the workflow','Write down the steps from start to finish. Note who does each task, what tools they use and where work gets delayed.'],['Choose one high-friction task','Look for repetitive data entry, enquiry routing, appointment reminders, report preparation or invoice follow-ups.'],['Keep a human checkpoint','For approvals, money movement and sensitive customer communication, design a clear review step instead of automating blindly.'],['Measure the result','Track time saved, response speed, error rates and whether the team actually adopts the new workflow.'],['Improve before expanding','Once one workflow is reliable, connect the next process. Small, well-tested automations are easier to maintain.']]},
{id:'website',category:'WEB DEVELOPMENT',title:'What makes a business website turn visits into enquiries?',intro:'A business website should answer three questions quickly: what do you offer, who do you help and what should a visitor do next? A beautiful interface matters, but clarity and trust make it useful.',points:[['Lead with a clear promise','Explain the outcome you help customers achieve. Avoid vague headlines that could describe any company.'],['Make services easy to understand','Describe the customer problem, the solution and the benefit in plain language.'],['Show proof honestly','Use real work, product screenshots, client feedback with permission and specific deliverables. Never invent testimonials or results.'],['Repeat a clear next step','Offer a relevant action such as requesting a quote, booking a consultation or sending a project brief.'],['Make it fast and usable','Check mobile layouts, image sizes, accessibility, form reliability and analytics before sending paid traffic.']]},
{id:'software',category:'BUSINESS SOFTWARE',title:'When spreadsheets stop being enough: signs it is time for custom software',intro:'Spreadsheets are useful and flexible. But as a business grows, disconnected sheets can make it harder to keep records consistent, understand current operations and coordinate a team.',points:[['The same information is entered repeatedly','Duplicate entry increases effort and creates mismatched records.'],['You cannot see the current picture','If stock, payments, orders or customer status live in separate files, reporting becomes slow and uncertain.'],['Access and accountability are unclear','Teams need role-based access, clear ownership and a reliable history of important changes.'],['Your process is unique','When off-the-shelf tools force awkward workarounds, a tailored system may fit better.'],['Define the business case first','Compare build and maintenance costs with time saved, error reduction and the value of better visibility. Custom software is not automatically the right answer.']]}
];
function BlogPage(){return <><PageHeader/><main className="inner-page wrap"><div className="eyebrow">THE KOSHIVA JOURNAL</div><h1>Ideas for a <em>smarter business.</em></h1><p className="page-lead">Practical thinking on websites, automation, software and digital growth—written to help you make better technology decisions.</p><div className="article-list">{articles.map((a,i)=><article className="article-card" id={a.id} key={a.id}><div className="article-index">0{i+1}</div><div className="article-body"><small>{a.category} · KOSHIVA INSIGHTS</small><h2>{a.title}</h2><p className="article-intro">{a.intro}</p><div className="article-points">{a.points.map(([heading,body])=><div key={heading}><h3>{heading}</h3><p>{body}</p></div>)}</div></div></article>)}</div><section className="portfolio-cta"><div><div className="eyebrow">PUT AN IDEA INTO ACTION</div><h2>Need a partner to <em>make it happen?</em></h2><p>Let’s talk about your business goals and the right next step.</p></div><a className="btn primary" href="/#contact">Talk to Koshiva ↗</a></section></main><PageFooter/></>;}
