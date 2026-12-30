import React, { useEffect, useRef, useState } from 'react';

const clients = [
  { name:'CS Cinematics', type:'Creative studio', title:'A stage for stories worth watching.', summary:'A cinematic digital home for a post-production studio, built around its films, craft and creative process.', image:'/images/cs-cinematics-homepage.jpg', imageAlt:'Screenshot of the CS Cinematics homepage', logo:'/images/cs-cinematics-logo.svg', mark:'CS', href:'https://cscinematics.in/', tags:['Website design','Creative portfolio'] },
  { name:'Kamal Woodcraft', type:'Woodworking manufacturer', title:'Craft, brought closer to customers.', summary:'A clear, product-led website that introduces the workshop and makes it easier for customers to enquire.', image:'/images/kamal-woodcraft-homepage.webp', imageAlt:'Kamal Woodcraft website homepage', logo:'/images/kamal-woodcraft-logo.webp', mark:'KW', href:'https://kamalwoodcraft.in/', tags:['Website design','Product showcase'] },
  { name:'Evergreen Group', type:'Business platform', title:'A digital platform built for Evergreen Group.', summary:'A cloud-based business platform designed and developed by Koshiva Solutions for Evergreen Group.', image:'/images/evergreen-stock-dashboard.webp', imageAlt:'Evergreen stock management dashboard', logo:'/images/evergreen-stock-logo.webp', mark:'EG', href:'https://evergreengroup.cloud/', tags:['Cloud platform','Custom software'] }
];
export function ClientShowcase() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const headingRef = useRef(null);
  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { heading.classList.add('is-animated'); observer.disconnect(); }
    }, { threshold: 0.35 });
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (hovering || focused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setActive(current => (current + 1) % clients.length), 8000);
    return () => window.clearTimeout(timer);
  }, [active, hovering, focused]);

  const select = index => { setActive(index); };
  return <section className="client-showcase" aria-labelledby="client-heading" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)} onFocus={() => setFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}><div className="wrap">
    <div className="client-intro"><div><div className="eyebrow">SELECTED CLIENT WORK</div><h2 id="client-heading" ref={headingRef} aria-label="Good work starts with good partnerships."><span className="partnership-type" aria-hidden="true">Good work starts with</span>{" "}<em aria-hidden="true"><span className="partnership-drop partnership-drop-one">good</span>{" "}<span className="partnership-drop partnership-drop-two">partnerships.</span></em></h2></div><p>Different businesses, different ambitions. A shared focus on creating something useful and memorable.</p></div>
    <div className="client-stage">{clients.map((client, index) => <div className={"client-feature client-slide" + (index === active ? " is-active" : "")} key={client.name} aria-hidden={index !== active} inert={index !== active ? true : undefined}>
      <div className={'client-feature-image' + (client.visual ? ' client-feature-visual ' + client.visual : '')}>{client.image ? <img key={client.image} src={client.image} alt={client.imageAlt} loading="lazy" decoding="async"/> : <div className="client-visual-mark" aria-label={client.name + ' branded artwork'}><span className="client-visual-orbit"/><strong>EVERGREEN</strong><small>GROUP · CLOUD PLATFORM</small></div>}<span className="client-image-label">SELECTED WORK <span> / 0{index + 1}</span></span></div>
      <div className="client-feature-copy"><div className="client-feature-top"><div className="client-feature-identity">{(client.logo || client.logoText) && <span className={'client-feature-brand'+(client.logoText?' evergreen-wordmark':'')}>{client.logo ? <img src={client.logo} alt={client.name+' logo'} width={client.name === 'Evergreen Group' ? 800 : client.name === 'Kamal Woodcraft' ? 256 : client.name === 'CS Cinematics' ? 64 : undefined} height={client.name === 'Evergreen Group' ? 267 : client.name === 'Kamal Woodcraft' ? 256 : client.name === 'CS Cinematics' ? 64 : undefined} decoding="async"/> : client.logoText}</span>}<span>{client.type}</span></div><span>0{index + 1} / 0{clients.length}</span></div><h3>{client.title}</h3><p>{client.summary}</p><div className="client-feature-tags">{client.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="client-feature-link"><div><small>PROJECT FOR</small><strong>{client.name}</strong></div><a href={client.href} target="_blank" rel="noopener noreferrer" aria-label={"Visit " + client.name + " website (opens in a new tab)"}>Visit website <span aria-hidden="true">↗</span></a></div></div>
    </div>)}</div>
    <div className="client-selector"><div className="client-tabs" role="group" aria-label="Select a client project" style={{'--client-count': clients.length}}>{clients.map((c,i)=><button key={c.name} className={i === active ? 'client-tab active' : 'client-tab'} aria-pressed={i === active} onClick={() => select(i)}><span className="client-tab-number">0{i + 1}</span><span className={'client-tab-logo'+(c.logo?' has-image':'')+(c.logoText?' evergreen-wordmark':'')}>{c.logo ? <img src={c.logo} alt="" aria-hidden="true" width={c.name === 'Evergreen Group' ? 800 : c.name === 'Kamal Woodcraft' ? 256 : c.name === 'CS Cinematics' ? 64 : undefined} height={c.name === 'Evergreen Group' ? 267 : c.name === 'Kamal Woodcraft' ? 256 : c.name === 'CS Cinematics' ? 64 : undefined} decoding="async"/> : c.logoText || c.mark || c.name.slice(0,2).toUpperCase()}</span><span className="client-tab-copy"><strong>{c.name}</strong><small>{c.type}</small></span><span className="client-tab-arrow">↗</span></button>)}</div></div>
  </div></section>;
}
const paths = {
 whatsapp:<><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.5 8.2c.2-.4.5-.4.7-.4h.4c.2 0 .3.1.4.4l.6 1.4c.1.2 0 .4-.1.5l-.5.6c.5 1 1.3 1.8 2.4 2.4l.6-.7c.1-.2.3-.2.5-.1l1.5.7c.2.1.3.2.3.4 0 .6-.3 1.2-.8 1.5-.5.3-1.1.3-1.8.1-2.2-.7-4.4-2.8-5.1-4.9-.3-.8.1-1.5.9-1.9Z"/></>,
 phone:<path d="M7.2 3.5 10 7l-1.6 2a14 14 0 0 0 6.6 6.6l2-1.6 3.5 2.8-.8 2.2c-.2.7-.9 1.1-1.6 1C10.5 19 5 13.5 4 5.9c-.1-.7.3-1.4 1-1.6l2.2-.8Z"/>,
 mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
 instagram:<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".7" fill="currentColor" stroke="none"/></>,
 facebook:<path d="M14 21v-8h3l.5-3H14V8c0-.9.4-1.5 1.8-1.5h1.9V3.8c-.4-.1-1.5-.2-2.7-.2-2.7 0-4.2 1.6-4.2 4.5V10H8v3h2.8v8"/>,
 website:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.2 2.4 3.3 5.4 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.4-3.3-9s1.1-6.6 3.3-9Z"/></>,
 business:<><path d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11Z" stroke="#34A853"/><circle cx="12" cy="10" r="2.6" stroke="#4285F4"/><path d="M7.2 5.1 9 7" stroke="#FBBC04"/><path d="M16.8 5.1 15 7" stroke="#EA4335"/></>
};
const links = [
  ['website','Website','https://www.koshivasolutions.com/'],['facebook','Facebook','https://www.facebook.com/profile.php?id=61597644053851'],['instagram','Instagram','https://www.instagram.com/koshivasolutions/'],['whatsapp','WhatsApp','https://wa.me/919875631675'],['mail','Email','mailto:koshivasolutions@gmail.com'],['business','Google Business','https://share.google/yhv1uKopOjQWrtD8e'],['phone','Call','tel:+919875631675']
];
const descriptions = {website:'Visit our website',facebook:'Follow on Facebook',instagram:'Follow on Instagram',whatsapp:'Chat with us',mail:'Send us an email',business:'View our Google Business profile',phone:'Speak to us'};
export function ContactLinks({ compact = false, hidePhone = false, hideWebsite = false, hideWhatsApp = false }) { return <div className={compact ? 'contact-icons compact' : 'contact-icons'} aria-label="Connect with Koshiva">{links.filter(([icon]) => !(hidePhone && icon === "phone") && !(hideWebsite && icon === "website") && !(hideWhatsApp && icon === "whatsapp")).map(([icon,label,href])=><a key={label} href={href} aria-label={label} {...(href.startsWith('https:') ? {target:'_blank',rel:'noopener noreferrer'} : {})}><span className={'contact-icon '+icon}><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[icon]}</svg></span><span className="contact-icon-label">{label}<small>{descriptions[icon]}</small></span><span className="contact-arrow">↗</span></a>)}</div>; }
export function QuickContact() {
  return <aside className="quick-contact" aria-label="Quick contact"><a className="quick-call" href="tel:+919875631675" aria-label="Call Koshiva Solutions"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths.phone}</svg><span>Call us</span></a><a className="quick-whatsapp" href="https://wa.me/919875631675" target="_blank" rel="noopener noreferrer" aria-label="Chat with Koshiva Solutions on WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths.whatsapp}</svg><span>WhatsApp</span></a></aside>;
}
export function FooterMap() {
  return <section className="footer-location wrap" aria-labelledby="location-title"><div className="footer-location-copy"><div className="eyebrow">FIND US</div><h2 id="location-title">Let's connect <em>in Kalyani.</em></h2><p>Nabagram, Anandanagar, Kalyani, Kulia P, West Bengal 741245</p><a href="https://share.google/yhv1uKopOjQWrtD8e" target="_blank" rel="noopener noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a></div><div className="footer-map"><iframe title="Map showing Koshiva Solutions in Kalyani" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.1869552091707!2d88.4860638!3d22.9801517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8bd7eebfbbeff%3A0xf1d47f4e406af91d!2sKoshiva%20Solutions!5e0!3m2!1sen!2sin!4v1798527802230!5m2!1sen!2sin" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div></section>;
}

