import React, { useState, useEffect } from 'react';
import { servicesData, serviceLinks, serviceVisuals } from './services.js';
import { Motion, Products, PointerWords, PointerPaint, HeroGlobe, ServiceParticles } from './Experience.jsx';
import { ClientShowcase, ContactLinks, QuickContact, FooterMap } from './ClientShowcase.jsx';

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
  ['＋', 'HRMS & Business Systems', 'Streamline people operations and everyday processes with connected systems.'],
  ['⌘', 'Technology Consulting', 'Get a practical technology roadmap for your goals, systems and next steps.'],
  ['◈', 'Cybersecurity & Digital Trust', 'Strengthen security awareness, access practices and digital readiness.']
];

const steps = [
  ['01', 'Discover', 'We learn about your business, customers, goals and the challenge worth solving.'],
  ['02', 'Define', 'We shape the right solution, priorities, scope and a clear project roadmap.'],
  ['03', 'Design & build', 'We turn the plan into a thoughtful experience and dependable technology.'],
  ['04', 'Test & refine', 'We review the details, test real workflows and improve what needs attention.'],
  ['05', 'Launch & support', 'We help you go live and stay available as your business evolves.']
];

const industries = ['Professional services', 'Retail & e-commerce', 'Real estate & construction', 'Education & coaching', 'Hospitality & restaurants', 'Startups & growing teams'];

function Site() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  useEffect(() => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    const service = servicesData.find(item => path === '/services/' + item.slug);
    const titles = {
      '/portfolio': ['Portfolio | Koshiva Solutions', 'Explore Koshiva-built products and digital solutions.'],
      '/blog': ['Blogs | Koshiva Solutions', 'Practical insights on business automation, websites and custom software.'],
      '/services': ['Business Technology Services | Koshiva Solutions', 'Explore web development, AI automation, software, data and digital growth services from Koshiva Solutions.']
    };
    const [title, description] = service
      ? [service.metaTitle, service.metaDescription]
      : (titles[path] || ['Koshiva Solutions | Technology That Moves Your Business Forward', 'AI automation, web development and custom software for businesses ready to move forward.']);
    document.title = title;
    const setMeta = (selector, attribute, value) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.includes('name=')) element.setAttribute('name', selector.match(/name="([^"]+)"/)[1]);
        else element.setAttribute('property', selector.match(/property="([^"]+)"/)[1]);
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', 'https://koshivasolutions.com' + path + '/');
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = 'https://koshivasolutions.com' + (path === '/' ? '/' : path + '/');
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

  const pagePath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pagePath === '/portfolio') return <PortfolioPage />;
  if (pagePath === '/blog') return <BlogPage />;
  if (pagePath === '/services') return <ServiceHubPage />;
  const activeService = servicesData.find(item => pagePath === '/services/' + item.slug);
  if (activeService) return <ServicePage service={activeService} />;

  return <>
    <header className="header">
      <a className="brand" href="#home" aria-label="Koshiva Solutions home"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a>
      <button className="toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        { [['Services','#services'],['Portfolio','/portfolio'],['Blogs','/blog'],['Our approach','#work'],['About','#about']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>) }
        <Products/>
        <a className="navcta" href="#contact" onClick={() => setMenuOpen(false)}>Start a project ↗</a>
      </nav>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><i/> TECHNOLOGY · AUTOMATION · DIGITAL GROWTH</div>
          <h1>Make your next move <em><PointerWords>your smartest one.</PointerWords></em></h1>
          <p>We help ambitious businesses work smarter and grow stronger with intelligent technology, thoughtful design and digital solutions built around real goals.</p>
          <div className="actions"><a className="btn primary" href="#contact">Discuss your project ↗</a><a className="btn quiet" href="/portfolio">Explore our work →</a></div>
          <div className="proofline"><span><b>01</b> Business-first thinking</span><span><b>02</b> Practical innovation</span><span><b>03</b> Built around your goals</span></div>
        </div>
        <HeroGlobe/>
        <div className="hero-foot"><span>BASED IN INDIA · WORKING WORLDWIDE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <div className="strip"><div className="wrap stripin"><span>ONE PARTNER FOR YOUR DIGITAL NEXT STEP</span><b>Strategy <i>✳</i> Technology <i>✳</i> Execution</b></div></div>

      <section className="section wrap" id="services">
        <div className="heading"><div><div className="eyebrow">WHAT WE DO</div><h2>Everything you need to <em><PointerWords>move forward.</PointerWords></em></h2></div><p>From your first website to connected business systems, we bring the right capabilities together around your goals.</p></div>
        <div className="cards">{services.map(([icon,title,desc],i)=><article className="card" key={title}><div className="cardtop"><span>{icon}</span><small>{String(i+1).padStart(2,'0')}</small></div><h3>{title}</h3><p>{desc}</p><a href={serviceLinks[title] || "#contact"}>Explore service ↗</a></article>)}</div>
      </section>

      <ClientShowcase/>

      <section className="feature" id="about"><div className="wrap featurein">
        <div className="visual"><div className="rings"/><strong>KS</strong><small>IDEAS INTO INTELLIGENT SYSTEMS</small></div>
        <div><div className="eyebrow">WHY KOSHIVA SOLUTIONS</div><h2>Your goals first.<br/><em>Technology with purpose.</em></h2><p>Technology should solve meaningful problems, not add complexity. We combine engineering, creative thinking and a collaborative approach to build solutions that work in the real world.</p><ul><li>✓ Solutions shaped around your business</li><li>✓ Modern, maintainable technology</li><li>✓ Clear communication and collaboration</li><li>✓ A focus on measurable, long-term value</li></ul><a className="textlink" href="#contact">Let's discuss your goals ↗</a></div>
      </div></section>

      <section className="work-preview" id="portfolio-preview"><div className="wrap"><div className="heading"><div><div className="eyebrow">SELECTED WORK</div><h2>Ideas made <em><PointerWords>useful.</PointerWords></em></h2></div><p>Explore a product built by Koshiva and see how we turn everyday business challenges into practical digital tools.</p></div><a className="featured-project" href="/#contact"><div className="project-art"><div className="pilot-window"><div className="pilot-top"><i/><i/><i/><span>PILOT · BILLING</span></div><div className="pilot-stats"><b>Billing</b><b>Inventory</b><b>Udhaari</b></div><div className="pilot-lines"><i/><i/><i/><i/></div></div><span className="project-orbit"/></div><div className="project-info"><small>KOShIVA PRODUCT · BUSINESS SOFTWARE</small><h3>Pilot Billing Software</h3><p>A practical POS and business-management solution designed to bring billing, inventory, customer dues and supplier payments into one workflow.</p><span className="textlink">Ask about Pilot ↗</span></div></a><div className="work-link"><a className="textlink" href="/portfolio">View portfolio and project approach ↗</a></div></div></section>

      <section className="section wrap" id="industries"><div className="heading"><div><div className="eyebrow">WHO WE HELP</div><h2>Designed for the way <em><PointerWords>business works.</PointerWords></em></h2></div><p>We adapt the solution to the people, processes and customers behind each organisation.</p></div><div className="industries">{industries.map((item,i)=><div key={item}><small>{String(i+1).padStart(2,'0')}</small><b>{item}</b><span>↗</span></div>)}</div></section>

      <section className="process" id="work"><div className="wrap"><div className="process-editorial"><img src="/images/bright-collaboration.webp" alt="Illustrative image of people collaborating on digital design" loading="lazy"/><span>COLLABORATION / FROM IDEA TO IMPACT</span></div><div className="eyebrow">HOW WE WORK</div><h2>From first conversation <em>to real progress.</em></h2><p className="process-intro">A straightforward, collaborative process keeps every project focused and moving.</p><div className="steps">{steps.map(([number,title,desc])=><article key={number}><small>{number}</small><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>

      <section className="insights-preview"><div className="wrap"><div className="heading"><div><div className="eyebrow">FROM THE BLOG</div><h2>Ideas for your <em><PointerWords>next step.</PointerWords></em></h2></div><p>Practical perspectives on digital growth, business automation and choosing technology that solves real problems.</p></div><div className="insight-cards"><a href="/blog#automation"><small>BUSINESS AUTOMATION</small><h3>Where should a growing business start with automation?</h3><span>Read article ↗</span></a><a href="/blog#website"><small>WEB DEVELOPMENT</small><h3>What makes a business website turn visits into enquiries?</h3><span>Read article ↗</span></a><a href="/blog#software"><small>BUSINESS SOFTWARE</small><h3>When spreadsheets stop being enough: signs it is time for custom software</h3><span>Read article ↗</span></a></div><div className="work-link"><a className="textlink" href="/blog">Visit the blog ↗</a></div></div></section>

      <section className="wrap contact" id="contact"><div className="contactbox">
        <div className="contact-copy"><div className="eyebrow">HAVE A PROJECT IN MIND?</div><h2>Let's turn your idea <em>into action.</em></h2><p>Tell us a little about your project. Our team will review your enquiry and get back to you to discuss the next step.</p><div className="contact-promise"><span>✳</span><div><b>A real conversation, not a sales script.</b><small>We’ll understand your needs before suggesting a solution.</small></div></div><ContactLinks/></div>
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

    <footer><div className="wrap footer-grid"><div className="footer-brand"><a className="brand" href="/"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a><p>Technology that moves<br/>your business forward.</p><span className="footer-note">Thoughtful technology. Practical impact.</span></div><div className="footer-col"><b>Explore</b><a href="/services">Services</a><a href="/portfolio">Portfolio</a><a href="/blog">Blogs</a><a href="/#about">About Koshiva</a></div><div className="footer-col"><b>What we do</b><div className="footer-services-links"><a href="/services">All services</a><a href="/services/web-development">Web development</a><a href="/services/ai-automation">AI automation</a><a href="/services/seo-digital-marketing">SEO & digital marketing</a><a href="/services/custom-saas-software">Custom software & SaaS</a><a href="/services/mobile-app-development">Mobile apps</a><a href="/services/data-engineering-etl">Data engineering</a><a href="/services/data-analytics-visualisation">Data analytics</a><a href="/services/lead-generation">Lead generation</a><a href="/services/ai-video-marketing">AI video marketing</a><a href="/services/hrms-business-systems">HRMS & business systems</a><a href="/services/technology-consulting">Technology consulting</a><a href="/services/cybersecurity-digital-trust">Cybersecurity & digital trust</a></div></div><div className="footer-col footer-contact"><b>Start a conversation</b><a href="mailto:koshivasolutions@gmail.com">koshivasolutions@gmail.com ↗</a><a href="tel:+919875631675" aria-label="Call Koshiva Solutions at +91 98756 31675">+91 98756 31675 ↗</a><a href="/#contact">Request a project consultation</a><span>Kalyani, West Bengal, India</span><span>Working with businesses worldwide</span><ContactLinks compact/></div></div><FooterMap/><div className="wrap footbottom"><span>© {new Date().getFullYear()} Koshiva Solutions. All rights reserved.</span><span>Privacy-minded. Business-focused. Built for what comes next.</span></div></footer>
  </>;
}


const portfolioProjects = [
  {type:'Client website · Creative studio',title:'CS Cinematics',image:'/images/cs-cinematics-homepage.jpg',imageAlt:'Screenshot of the CS Cinematics homepage',logo:'/images/cs-cinematics-logo.svg',url:'https://cscinematics.in/',desc:'A cinematic post-production studio website built to let the work lead: featured showreel, selected film archive, service categories, a five-step production process and clear project enquiries.',tags:['Creative studio website','Showreel presentation','Work archive','Service pages'],note:'Website designed and developed by Koshiva Solutions',mark:'CS'},
  {type:'Client website · Woodworking manufacturer',title:'Kamal Woodcraft',imageAlt:'Kamal Woodcraft workshop',image:'https://kamalwoodcraft.in/woodcraft/real-v2/workshop.webp',url:'https://kamalwoodcraft.in/',desc:'A business website for a Kalyani-based woodworking workshop, presenting its furniture components, custom turning and cutting services, real workshop work, product information and WhatsApp-first quote journey.',tags:['B2B business website','Product catalogue','Workshop gallery','WhatsApp enquiries'],note:'Website designed and developed by Koshiva Solutions',mark:'KW'},
  {type:'Client platform · Business software',title:'Evergreen Group',image:'/images/evergreen-homepage-preview.jpg',imageAlt:'Screenshot of Evergreen Group’s publicly accessible sign-in homepage',logoText:'Evergreen',url:'https://evergreengroup.cloud/',desc:'A cloud-based business platform created for Evergreen Group. Koshiva Solutions designed and developed the digital product; the live platform currently opens through its sign-in page.',tags:['Cloud platform','Custom software','Business digitalisation'],note:'Platform designed and developed by Koshiva Solutions',mark:'EG'},
];

function PageHeader(){return <header className="header"><a className="brand" href="/"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a><nav className="nav page-nav"><a href="/services">Services</a><Products/><a href="/portfolio">Portfolio</a><a href="/blog">Blogs</a><a className="navcta" href="/#contact">Start a project ↗</a></nav></header>;}
function PageFooter(){return <footer><div className="wrap footer-grid"><div className="footer-brand"><a className="brand" href="/"><span className="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a><p>Technology that moves<br/>your business forward.</p></div><div className="footer-col"><b>Explore</b><a href="/#services">Services</a><a href="/portfolio">Portfolio</a><a href="/blog">Blogs</a></div><div className="footer-col"><b>Contact</b><a href="mailto:koshivasolutions@gmail.com">koshivasolutions@gmail.com ↗</a><a href="tel:+919875631675" aria-label="Call Koshiva Solutions at +91 98756 31675">+91 98756 31675 ↗</a><a href="/#contact">Discuss a project</a><span>Kalyani, West Bengal, India</span><ContactLinks compact/></div></div><FooterMap/><div className="wrap footbottom"><span>© {new Date().getFullYear()} Koshiva Solutions. All rights reserved.</span><span>Technology that moves your business forward.</span></div></footer>;}
function PortfolioPage(){return <><PageHeader/><main className="inner-page wrap"><div className="eyebrow">THE KOSHIVA PORTFOLIO</div><h1>Work that turns <em>ideas into impact.</em></h1><p className="page-lead">A growing collection of products, digital experiences and solutions shaped around real business needs. We value clarity, usefulness and thoughtful execution over empty claims.</p><div className="portfolio-grid">{portfolioProjects.map((p,i)=><article className="portfolio-card" key={p.title}><div className="portfolio-art">{p.image ? <img className="portfolio-photo" src={p.image} alt={p.imageAlt} loading="lazy"/> : <div className="portfolio-symbol">{p.mark}</div>}{p.logo ? <img className="portfolio-client-logo" src={p.logo} alt={p.title+" logo"}/> : p.logoText && <span className="portfolio-client-wordmark">{p.logoText}</span>}<span>KOSHIVA / SELECTED WORK</span><small>{p.type.toUpperCase()}</small></div><div className="portfolio-copy"><small>{p.type.toUpperCase()}</small><h2>{p.title}</h2><p>{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-note">{p.note}</div>{p.url && <a className="textlink portfolio-visit" href={p.url} target="_blank" rel="noreferrer">Visit live project ↗</a>}</div></article>)}</div><section className="portfolio-cta"><div><div className="eyebrow">HAVE A CHALLENGE TO SOLVE?</div><h2>Your project could be <em>the next story.</em></h2><p>Tell us what you are trying to improve. We’ll help you explore a practical digital solution.</p></div><a className="btn primary" href="/#contact">Discuss your project ↗</a></section></main><PageFooter/></>;}
const articles=[
{id:'automation',category:'BUSINESS AUTOMATION',title:'Where should a growing business start with automation?',intro:'Automation works best when it removes friction from a process your team already understands. Start with the repeated tasks that consume time, create avoidable errors or slow down customer response.',points:[['Map the workflow','Write down the steps from start to finish. Note who does each task, what tools they use and where work gets delayed.'],['Choose one high-friction task','Look for repetitive data entry, enquiry routing, appointment reminders, report preparation or invoice follow-ups.'],['Keep a human checkpoint','For approvals, money movement and sensitive customer communication, design a clear review step instead of automating blindly.'],['Measure the result','Track time saved, response speed, error rates and whether the team actually adopts the new workflow.'],['Improve before expanding','Once one workflow is reliable, connect the next process. Small, well-tested automations are easier to maintain.']]},
{id:'website',category:'WEB DEVELOPMENT',title:'What makes a business website turn visits into enquiries?',intro:'A business website should answer three questions quickly: what do you offer, who do you help and what should a visitor do next? A beautiful interface matters, but clarity and trust make it useful.',points:[['Lead with a clear promise','Explain the outcome you help customers achieve. Avoid vague headlines that could describe any company.'],['Make services easy to understand','Describe the customer problem, the solution and the benefit in plain language.'],['Show proof honestly','Use real work, product screenshots, client feedback with permission and specific deliverables. Never invent testimonials or results.'],['Repeat a clear next step','Offer a relevant action such as requesting a quote, booking a consultation or sending a project brief.'],['Make it fast and usable','Check mobile layouts, image sizes, accessibility, form reliability and analytics before sending paid traffic.']]},
{id:'software',category:'BUSINESS SOFTWARE',title:'When spreadsheets stop being enough: signs it is time for custom software',intro:'Spreadsheets are useful and flexible. But as a business grows, disconnected sheets can make it harder to keep records consistent, understand current operations and coordinate a team.',points:[['The same information is entered repeatedly','Duplicate entry increases effort and creates mismatched records.'],['You cannot see the current picture','If stock, payments, orders or customer status live in separate files, reporting becomes slow and uncertain.'],['Access and accountability are unclear','Teams need role-based access, clear ownership and a reliable history of important changes.'],['Your process is unique','When off-the-shelf tools force awkward workarounds, a tailored system may fit better.'],['Define the business case first','Compare build and maintenance costs with time saved, error reduction and the value of better visibility. Custom software is not automatically the right answer.']]}
];
function InlineArticleText({text}) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g).filter(Boolean);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (link) return <a key={index} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>;
    return part;
  });
}

function ArticleContent({content}) {
  const lines = content.replace(/\r/g, '').split('\n');
  const blocks = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) { index++; continue; }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const Tag = heading[1].length === 1 ? 'h3' : 'h4';
      blocks.push(<Tag key={index}><InlineArticleText text={heading[2]}/></Tag>);
      index++;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^\s*>/.test(lines[index])) quote.push(lines[index++].replace(/^\s*>\s?/, ''));
      blocks.push(<blockquote key={index}><InlineArticleText text={quote.join(' ')}/></blockquote>);
      continue;
    }
    const unordered = /^[-*]\s+/.test(line), ordered = /^\d+\.\s+/.test(line);
    if (unordered || ordered) {
      const items = [];
      const pattern = unordered ? /^[-*]\s+/ : /^\d+\.\s+/;
      while (index < lines.length && pattern.test(lines[index].trim())) items.push(lines[index++].trim().replace(pattern, ''));
      const List = ordered ? 'ol' : 'ul';
      blocks.push(<List key={index}>{items.map((item, itemIndex) => <li key={itemIndex}><InlineArticleText text={item}/></li>)}</List>);
      continue;
    }
    const paragraph = [line];
    index++;
    while (index < lines.length && lines[index].trim() && !/^(#{1,3})\s+|^>\s?|^[-*]\s+|^\d+\.\s+/.test(lines[index].trim())) paragraph.push(lines[index++].trim());
    blocks.push(<p key={index}><InlineArticleText text={paragraph.join(' ')}/></p>);
  }
  return <div className="published-content">{blocks}</div>;
}

function BlogPage(){
  const [published, setPublished] = useState([]);
  useEffect(() => { const controller = new AbortController(); fetch('/api/blog', { signal: controller.signal }).then(r => r.ok ? r.json() : { posts: [] }).then(data => setPublished(Array.isArray(data.posts) ? data.posts : [])).catch(() => {}); return () => controller.abort(); }, []);
  return <><PageHeader/><main className="inner-page wrap"><div className="eyebrow">THE KOSHIVA JOURNAL</div><h1>Ideas for a <em>smarter business.</em></h1><p className="page-lead">Practical thinking on websites, automation, software and digital growth—written to help you make better technology decisions.</p><div className="article-list">{published.map(a => <article className="article-card published-card" id={a.slug} key={a.slug}><div className="article-index">✳</div><div className="article-body"><small>{a.category} · {new Date(a.publishedAt).toLocaleDateString('en', {year:'numeric',month:'short',day:'numeric'})}</small><h2>{a.title}</h2><p className="article-intro">{a.excerpt}</p>{a.imageUrl && <figure className="article-figure"><img className="article-image" src={a.imageUrl} alt={a.imageAlt || ''} loading="lazy"/>{a.imageCaption && <figcaption>{a.imageCaption}</figcaption>}</figure>}<ArticleContent content={a.content}/></div></article>)}{articles.map((a,i)=><article className="article-card" id={a.id} key={a.id}><div className="article-index">0{i+1}</div><div className="article-body"><small>{a.category} · KOSHIVA INSIGHTS</small><h2>{a.title}</h2><p className="article-intro">{a.intro}</p><div className="article-points">{a.points.map(([heading,body])=><div key={heading}><h3>{heading}</h3><p>{body}</p></div>)}</div></div></article>)}</div><section className="portfolio-cta"><div><div className="eyebrow">PUT AN IDEA INTO ACTION</div><h2>Need a partner to <em>make it happen?</em></h2><p>Let’s talk about your business goals and the right next step.</p></div><a className="btn primary" href="/#contact">Talk to Koshiva ↗</a></section></main><PageFooter/></>;}


function ServiceHubPage(){
  return <><PageHeader/><main className="inner-page wrap service-hub">
    <ServiceParticles/>
    <div className="eyebrow">KOSHIVA SOLUTIONS · OUR SERVICES</div>
    <h1>Technology and business services for <em><PointerWords>your next stage of growth.</PointerWords></em></h1>
    <p className="page-lead">Explore practical services for websites, automation, software, data, security readiness and business improvement. Each engagement starts with your goals and the problem you need to solve.</p>
    <div className="service-hub-grid">{servicesData.map((service,index)=>{const visual=serviceVisuals[service.slug];const image=visual.image.replace('w=1600&q=82','w=720&q=72');return <a className="service-hub-card" href={'/services/'+service.slug} key={service.slug}><div className="service-card-art"><img src={image} alt="" loading="lazy" decoding="async"/><span className="service-art-mark">{String(index+1).padStart(2,'0')}</span><i className="service-art-orbit" aria-hidden="true"/></div><small>{service.category.toUpperCase()}</small><h2>{service.title}</h2><p>{service.intro}</p><span>Explore service ↗</span></a>})}</div>
    <section className="service-cta"><div><div className="eyebrow">NOT SURE WHERE TO START?</div><h2>Let's find the right <em><PointerWords>next step.</PointerWords></em></h2><p>Tell us what you want to improve. We can help you identify a practical starting point.</p></div><a className="btn primary" href="/#contact">Discuss your project ↗</a></section>
  </main><PageFooter/></>;
}


function ServiceVisual({service}) {
  const visual = serviceVisuals[service.slug];
  const image720 = visual.image.replace('w=1600&q=82','w=720&q=72');
  return <aside className={"service-visual scene-"+service.slug} aria-label={service.title+" service visual"}>
    <div className="service-photo"><img src={image720} srcSet={image720+' 720w, '+visual.image+' 1600w'} sizes="(max-width: 760px) 100vw, 50vw" alt={visual.imageAlt} loading="eager" fetchPriority="high" decoding="async"/><span>{visual.eyebrow}</span></div>
    <div className="visual-frame">
      <div className="visual-topbar"><span><i/> KOSHIVA / {visual.eyebrow}</span><small>CONCEPT PREVIEW</small></div>
      <div className="visual-window">
        <div className="visual-sidebar"><b>KS</b><span className="active"/><span/><span/><span/></div>
        <div className="visual-main">
          <div className="visual-heading"><small>YOUR BUSINESS, MOVING FORWARD</small><b>{visual.heading}</b></div>
          <div className="visual-stats">{visual.stats.map(([label,value])=><div key={label}><small>{label}</small><b>{value}</b></div>)}</div>
          <div className="visual-flow">{visual.steps.map((step,index)=><div key={step} className="visual-step"><i>{String(index+1).padStart(2,'0')}</i><span>{step}</span>{index<visual.steps.length-1&&<em>→</em>}</div>)}</div>
          <div className="visual-chart"><div><b>WORKFLOW OVERVIEW</b><small>Illustrative interface</small></div><div className="visual-bars">{visual.bars.map((height,index)=><i key={index} style={{'--bar-height':height+'%'}}/>)}</div></div>
          <div className="visual-chips">{visual.chips.map(chip=><span key={chip}>{chip}</span>)}</div>
        </div>
      </div>
    </div>
    <p className="visual-caption">A visual concept to show how this service can support your business—not a live client dashboard.</p>
  </aside>;
}

function ServicePage({service}){
  const related = service.related.map(slug => servicesData.find(item => item.slug === slug)).filter(Boolean);
  const schema = [
    {"@context":"https://schema.org","@type":"Service","name":service.title,"serviceType":service.title,"description":service.metaDescription,"provider":{"@type":"Organization","name":"Koshiva Solutions","url":"https://koshivasolutions.com/","telephone":"+91-98756-31675"},"areaServed":[{"@type":"Country","name":"India"},{"@type":"Place","name":"Worldwide"}],"url":"https://koshivasolutions.com/services/"+service.slug+"/"},
    {"@context":"https://schema.org","@type":"FAQPage","mainEntity":service.faqs.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))}
  ];
  return <><PageHeader/><main className="service-page">
    <section className="service-hero wrap"><div className="service-hero-grid"><div className="service-hero-copy"><div className="eyebrow"><a href="/services">SERVICES</a> / {service.category.toUpperCase()}</div><h1><PointerWords>{service.h1}</PointerWords></h1><p className="service-lead">{service.intro}</p><div className="actions"><a className="btn primary" href="/#contact">Discuss your project ↗</a><a className="btn quiet" href="/portfolio">Explore our work →</a></div><div className="service-proof"><span>Business-first planning</span><span>Built around your workflow</span><span>Based in India · Working worldwide</span></div></div><ServiceVisual service={service}/></div></section>
    <section className="service-overview wrap"><div><div className="eyebrow">THE RIGHT APPROACH</div><h2>Technology should solve <em>real problems.</em></h2></div><div><p>{service.overview}</p><p>{service.audience}</p></div></section>
    <section className="service-capabilities"><div className="wrap"><div className="eyebrow">WHAT THIS SERVICE CAN INCLUDE</div><h2>Practical capabilities. <em>Clear priorities.</em></h2><div className="service-cap-grid">{service.capabilities.map((item,i)=><article key={item}><small>{String(i+1).padStart(2,'0')}</small><h3>{item}</h3></article>)}</div></div></section>
    <section className="service-difference"><div className="wrap"><div className="eyebrow">THE KOSHIVA DIFFERENCE</div><h2>Not a quick hand-off. <em>A partner for what comes next.</em></h2><p className="difference-intro">We bring a future-first mindset to practical business challenges. The right technology should fit your people, your process and the direction you want to grow—not force you into someone else's template.</p><div className="difference-grid"><article><small>01 / UNDERSTAND FIRST</small><h3>We start with your business.</h3><p>We listen, ask useful questions and understand the real problem before recommending a solution.</p></article><article><small>02 / BUILT WITH PURPOSE</small><h3>Modern technology, practical thinking.</h3><p>We choose tools and approaches for usefulness, maintainability and the needs of the project—not for buzzwords.</p></article><article><small>03 / WORK TOGETHER</small><h3>Clear communication throughout.</h3><p>You stay part of the process, with shared priorities, visible progress and decisions explained in plain language.</p></article><article><small>04 / BEYOND LAUNCH</small><h3>Relationships over transactions.</h3><p>We aim to build long-term working relationships and help your digital capabilities evolve as your business grows.</p></article></div></div></section>
    <section className="service-purpose wrap"><div><div className="eyebrow">WHY WE BUILD</div><h2>Helping Indian businesses <em>take their next leap.</em></h2></div><div><p>Our ambition is to help Indian businesses access thoughtful, modern technology and compete with confidence in a digital-first world. From a local business taking its first online step to a growing company building its next platform, progress should be practical and accessible.</p><p>We also believe a business should contribute beyond its work. Alongside our technology journey, Koshiva supports community-focused efforts such as food and blanket donations and helping people in need. We want growth to create a positive impact around us, too.</p></div></section>
    <section className="service-outcomes wrap"><div><div className="eyebrow">THE BUSINESS VALUE</div><h2>Designed to make work <em>more effective.</em></h2><p>Every project is scoped around the needs of your organisation. Depending on the agreed requirements, the work can help you:</p></div><ul>{service.outcomes.map(item=><li key={item}>↗ <span>{item}</span></li>)}</ul></section>
    <section className="service-process"><div className="wrap"><div className="eyebrow">HOW WE WORK</div><h2>A clear path from <em>idea to implementation.</em></h2><div className="service-process-grid">{service.process.map((item,i)=><article key={item}><small>STEP {String(i+1).padStart(2,'0')}</small><p>{item}</p></article>)}</div></div></section>
    <section className="service-faq wrap"><div className="eyebrow">COMMON QUESTIONS</div><h2>What you may want <em>to know.</em></h2><div className="service-faq-grid">{service.faqs.map(([q,a])=><article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div></section>
    {related.length>0 && <section className="related-services wrap"><div className="eyebrow">RELATED SERVICES</div><h2>Explore what else <em>we can help with.</em></h2><div className="related-grid">{related.map(item=><a href={'/services/'+item.slug} key={item.slug}><b>{item.title}</b><span>Explore ↗</span></a>)}</div></section>}
    <section className="service-bottom-cta wrap"><div><div className="eyebrow">READY TO MOVE FORWARD?</div><h2>Let's talk about <em>{service.title.toLowerCase()}.</em></h2><p>Share your goals and the challenge you are trying to solve. We will help you work out a sensible next step.</p></div><a className="btn primary" href="/#contact">Start a conversation ↗</a></section>
  </main><PageFooter/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} /></>;
}

export default function App() { return <><Motion/><Site/><QuickContact/><PointerPaint/></>; }
