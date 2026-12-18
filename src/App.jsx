import React, { useState } from "react";

const services = [
  { no: "01", icon: "✳", title: "AI Automation & Intelligent Workflows", tag: "AI + OPERATIONS", desc: "Reduce repetitive work, connect business tools and design practical AI-assisted workflows—from enquiry handling to internal operations.", items: ["Workflow automation", "AI assistants and chatbots", "Business process integration"] },
  { no: "02", icon: "⌘", title: "Websites & Web Applications", tag: "WEB ENGINEERING", desc: "Fast, responsive digital experiences built to communicate your value, support customers and turn qualified visitors into enquiries.", items: ["Business websites and landing pages", "Custom web applications", "React and Python/FastAPI solutions"] },
  { no: "03", icon: "◎", title: "SEO & Digital Marketing", tag: "ORGANIC GROWTH", desc: "Build discoverability with useful content, technical SEO, search strategy and consistent digital campaigns—not empty ranking promises.", items: ["Technical and on-page SEO", "Content and social media strategy", "Analytics and conversion improvement"] },
  { no: "04", icon: "↗", title: "Lead Generation Systems", tag: "DEMAND GENERATION", desc: "Create measurable acquisition journeys that help the right prospects discover your business and take the next step.", items: ["Landing pages and lead capture", "CRM and follow-up automation", "Campaign tracking and reporting"] },
  { no: "05", icon: "▦", title: "SaaS, HRMS & Custom Business Software", tag: "SOFTWARE PRODUCTS", desc: "Turn complex processes into dependable software—designed around your workflows, users, permissions and future roadmap.", items: ["SaaS product development", "HRMS and workforce workflows", "POS, inventory and billing systems"] },
  { no: "06", icon: "⌁", title: "Data Engineering & ETL Pipelines", tag: "DATA PLATFORMS", desc: "Bring data together with reliable ingestion, transformation and orchestration pipelines that create a stronger foundation for decisions.", items: ["ETL/ELT pipeline development", "Data integration and quality checks", "Warehouse and reporting foundations"] },
  { no: "07", icon: "▤", title: "Data Analytics & Visualisation", tag: "BUSINESS INTELLIGENCE", desc: "Make business performance easier to understand through clean data models, useful dashboards and decision-ready visualisations.", items: ["Interactive dashboards", "KPI and operational reporting", "Analytics automation"] },
  { no: "08", icon: "▶", title: "AI Videos & Creative Production", tag: "CONTENT SYSTEMS", desc: "Create polished promotional videos and visual content that explain products, communicate offers and support your marketing calendar.", items: ["AI-assisted marketing videos", "Product explainers and demos", "Social-first creative assets"] },
  { no: "09", icon: "◇", title: "Mobile Apps & Product Engineering", tag: "DIGITAL PRODUCTS", desc: "Design and develop customer- and team-facing applications with clear user journeys and a maintainable technical foundation.", items: ["Mobile application development", "API and backend engineering", "Product discovery and prototyping"] }
];

const process = [
  ["01", "Understand", "We start with your goals, users, constraints and the real problem behind the brief."],
  ["02", "Plan", "We define the right scope, user journey, technology and delivery milestones."],
  ["03", "Create", "We design, engineer and test the solution with clear communication throughout."],
  ["04", "Improve", "We launch, measure what matters and identify the next meaningful improvement."]
];

const faqs = [
  ["What does Koshiva Solutions do?", "We build digital products and growth systems across AI automation, web development, SEO and digital marketing, lead generation, SaaS and custom software, HRMS, ETL/data engineering, analytics, dashboards, mobile apps and AI video content."],
  ["Do you work with clients outside India?", "Yes. Koshiva Solutions is based in Kalyani, West Bengal, India and is open to working with businesses and teams internationally. Project scope, timelines and communication are agreed before work begins."],
  ["Can you build custom SaaS, HRMS or POS software?", "Yes. We can scope custom business software such as SaaS platforms, HRMS workflows, POS billing, inventory and reporting systems around the client's requirements."],
  ["Do you guarantee Google rankings or leads?", "No ethical SEO or lead generation provider can guarantee a specific ranking or number of leads. We focus on sound strategy, useful content, technical quality, measurement and continuous improvement."]
];

function Brand({ footer = false }) {
  return <a className="brand" href="#top" aria-label="Koshiva Solutions home"><span className="brand-mark">KS</span><span className="brand-word">KOSHIVA<small>SOLUTIONS</small></span></a>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent("Project enquiry — Koshiva Solutions");
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
      "\nCompany: " + data.get("company") + "\nService: " + data.get("service") +
      "\nBudget: " + data.get("budget") + "\nProject: " + data.get("details")
    );
    window.location.href = "mailto:hello@koshivasolutions.com?subject=" + subject + "&body=" + body;
    setSent(true);
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="header-inner"><Brand />
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "✕" : "☰"}</button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {[["Services","#services"],["Solutions","#solutions"],["Industries","#industries"],["Our process","#process"],["Insights","#insights"]].map(([label,href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Start a project <span>↗</span></a>
        </nav>
      </div>
    </header>

    <main id="main">
      <section className="hero" id="top">
        <div className="hero-grid"></div>
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot"></span> DIGITAL ENGINEERING · AI · GROWTH</div>
            <h1>Make technology your <span className="gradient-text">unfair advantage.</span></h1>
            <p className="hero-lede">We design intelligent digital systems that help ambitious businesses work smarter, reach the right customers and turn complex ideas into products that move them forward.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contact">Let’s build what’s next <span>↗</span></a><a className="button button-ghost" href="#services">Explore capabilities <span>↓</span></a></div>
            <div className="hero-proof"><span>AI & AUTOMATION</span><i></i><span>SOFTWARE & DATA</span><i></i><span>DIGITAL GROWTH</span></div>
          </div>
          <div className="hero-visual" aria-label="Abstract animated illustration of connected digital systems">
            <div className="visual-halo"></div><div className="visual-orbit orbit-a"></div><div className="visual-orbit orbit-b"></div>
            <div className="core-node"><span>KS</span><small>INTELLIGENCE<br/>IN MOTION</small></div>
            <div className="orbit-node node-ai"><b>✳</b><span>AI SYSTEMS</span></div>
            <div className="orbit-node node-data"><b>▥</b><span>DATA FLOW</span></div>
            <div className="orbit-node node-growth"><b>↗</b><span>GROWTH</span></div>
            <div className="orbit-node node-code"><b>⌘</b><span>SOFTWARE</span></div>
            <div className="signal signal-one"></div><div className="signal signal-two"></div><div className="signal signal-three"></div>
            <div className="visual-caption">CONNECTED THINKING. PRACTICAL TECHNOLOGY.</div>
          </div>
          <div className="hero-bottom"><span>BASED IN KALYANI, INDIA</span><span>WORKING WITH AMBITIOUS TEAMS WORLDWIDE</span><a href="#services">SCROLL TO EXPLORE ↓</a></div>
        </div>
      </section>

      <section className="trust-band"><div className="container trust-inner"><span>ONE PARTNER. MULTIPLE CAPABILITIES.</span><b>Strategy <i>✳</i> Engineering <i>✳</i> Automation <i>✳</i> Growth</b></div></section>

      <section className="section container" id="services">
        <div className="section-heading"><div><div className="eyebrow">WHAT WE DO</div><h2>From first idea to <span className="gradient-text">intelligent execution.</span></h2></div><p>Technology, data and digital growth—brought together around the outcomes your business needs.</p></div>
        <div className="service-grid">{services.map(service => <article className="service-card" key={service.no}><div className="service-top"><span className="service-icon">{service.icon}</span><span className="service-no">{service.no}</span></div><div className="service-tag">{service.tag}</div><h3>{service.title}</h3><p>{service.desc}</p><ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul><a href="#contact" className="card-link" aria-label={"Discuss " + service.title}>Explore this capability <span>↗</span></a></article>)}</div>
      </section>

      <section className="solutions-section" id="solutions"><div className="container solutions-layout"><div className="solutions-art"><div className="stack-ring ring-one"></div><div className="stack-ring ring-two"></div><div className="stack-core"><span>KS</span><small>ONE CONNECTED<br/>DIGITAL ECOSYSTEM</small></div><div className="stack-chip chip-top">AUTOMATE</div><div className="stack-chip chip-left">ENGINEER</div><div className="stack-chip chip-right">ANALYSE</div><div className="stack-chip chip-bottom">GROW</div></div><div className="solutions-copy"><div className="eyebrow">A CONNECTED APPROACH</div><h2>Better systems create <span className="gradient-text">better possibilities.</span></h2><p>Disconnected tools, manual processes and unclear data slow teams down. We help bring the moving parts together—from customer acquisition and operations to software, analytics and decision-making.</p><div className="capability-list"><div><b>01 / Attract</b><span>SEO, digital marketing and lead generation</span></div><div><b>02 / Automate</b><span>AI workflows, integrations and business process automation</span></div><div><b>03 / Operate</b><span>SaaS, HRMS, POS and custom applications</span></div><div><b>04 / Understand</b><span>ETL pipelines, analytics and data visualisation</span></div></div><a className="inline-link" href="#contact">Tell us what you want to improve <span>↗</span></a></div></div></section>

      <section className="section container" id="industries"><div className="section-heading"><div><div className="eyebrow">WHO WE WORK WITH</div><h2>Built around your <span className="gradient-text">business reality.</span></h2></div><p>We adapt the solution to your operating model, customers and stage of growth.</p></div><div className="industry-grid">{[["01","Startups & SaaS","Launch, validate and scale digital products."],["02","Retail & e-commerce","Connect sales, inventory, customer journeys and reporting."],["03","Professional services","Improve lead handling, delivery workflows and visibility."],["04","Manufacturing & distribution","Connect operational data, processes and business systems."],["05","Education & HR teams","Support learning, people operations and internal workflows."],["06","Real estate & hospitality","Create stronger digital experiences and enquiry journeys."]].map(([n,t,d])=><article className="industry-card" key={n}><small>{n}</small><div><h3>{t}</h3><p>{d}</p></div><span>↗</span></article>)}</div></section>

      <section className="process-section" id="process"><div className="container"><div className="eyebrow">HOW WE WORK</div><div className="section-heading process-heading"><h2>Clear thinking. Thoughtful building. <span className="gradient-text">Meaningful progress.</span></h2><p>A collaborative process designed to keep the work focused, transparent and useful.</p></div><div className="process-grid">{process.map(([n,t,d])=><article key={n}><span className="process-number">{n}</span><div className="process-line"></div><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>

      <section className="section container insights-section" id="insights"><div className="section-heading"><div><div className="eyebrow">BUILT ON USEFUL KNOW-HOW</div><h2>Technology should make <span className="gradient-text">work better.</span></h2></div><p>We believe in clear explanations, practical engineering and decisions backed by evidence—not buzzwords.</p></div><div className="insight-grid"><article><span>AI & AUTOMATION</span><h3>Make repetitive work a thing of the past.</h3><p>Identify high-friction tasks and explore where automation can save time and reduce hand-offs.</p></article><article><span>DATA & ANALYTICS</span><h3>Turn scattered data into a clearer picture.</h3><p>Build dependable pipelines and useful dashboards that help teams ask better questions.</p></article><article><span>SEARCH & GROWTH</span><h3>Earn attention by being genuinely useful.</h3><p>Build a durable search presence with helpful pages, technical foundations and consistent measurement.</p></article></div></section>

      <section className="faq-section"><div className="container faq-layout"><div><div className="eyebrow">GOOD QUESTIONS</div><h2>Before we <span className="gradient-text">get started.</span></h2><p>Some quick answers about how we work and what we build.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><article className={openFaq===i?"faq-item active":"faq-item"} key={q}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)} aria-expanded={openFaq===i}><span>{q}</span><b>{openFaq===i?"−":"+"}</b></button>{openFaq===i&&<p>{a}</p>}</article>)}</div></div></section>

      <section className="contact-section container" id="contact"><div className="contact-panel"><div className="contact-copy"><div className="eyebrow">HAVE A CHALLENGE WORTH SOLVING?</div><h2>Let’s turn your next idea into <span className="gradient-text">real progress.</span></h2><p>Share a little about your business and what you want to achieve. We’ll start with a conversation—not a sales script.</p><a className="contact-email" href="mailto:hello@koshivasolutions.com">hello@koshivasolutions.com <span>↗</span></a><div className="contact-location">KALYANI, WEST BENGAL, INDIA <i>·</i> AVAILABLE FOR GLOBAL PROJECTS</div></div><form className="contact-form" onSubmit={submit}><div className="form-row"><label>Your name<input name="name" required autoComplete="name" placeholder="How should we address you?"/></label><label>Work email<input name="email" type="email" required autoComplete="email" placeholder="you@company.com"/></label></div><div className="form-row"><label>Company (optional)<input name="company" autoComplete="organization" placeholder="Your company"/></label><label>What are you looking for?<select name="service" defaultValue=""><option value="" disabled>Select a capability</option>{services.map(s=><option key={s.no}>{s.title}</option>)}<option>Not sure yet — help me scope it</option></select></label></div><label>Estimated project budget<select name="budget" defaultValue="Not decided"><option>Not decided</option><option>Under $1,000</option><option>$1,000–$5,000</option><option>$5,000–$15,000</option><option>$15,000+</option></select></label><label>Tell us about your project<textarea name="details" rows="4" placeholder="What are you trying to build, automate or improve?"></textarea></label><button className="button button-primary form-submit" type="submit">Send project enquiry <span>↗</span></button>{sent&&<p className="form-note" role="status">Your email app should open with a draft enquiry. Please review and send it to complete your enquiry.</p>}</form></div></section>
    </main>

    <footer className="site-footer"><div className="container footer-main"><div><Brand /><p className="footer-tagline">Building smarter digital futures.</p><p className="footer-intro">Intelligent technology, thoughtful engineering and digital growth for businesses ready to move forward.</p></div><div className="footer-links"><div><b>EXPLORE</b><a href="#services">Services</a><a href="#solutions">Solutions</a><a href="#industries">Industries</a><a href="#process">Our process</a></div><div><b>CONNECT</b><a href="mailto:hello@koshivasolutions.com">Email us</a><a href="https://www.instagram.com/koshivasolutions/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.linkedin.com/company/koshiva-solutions/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Koshiva Solutions. All rights reserved.</span><span>Designed with intent. Built for what’s next.</span></div></footer>
  </>;
}
