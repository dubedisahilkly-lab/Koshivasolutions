import React, { useEffect, useState } from 'react';

const clients = [
  { name:'CS Cinematics', type:'Creative studio', title:'A stage for stories worth watching.', summary:'A cinematic digital home for a post-production studio, built around its films, craft and creative process.', image:'https://cscinematics.in/images/services/furniture-films.jpg', imageAlt:'A frame from a CS Cinematics furniture film', href:'https://cscinematics.in/', tags:['Website design','Creative portfolio'] },
  { name:'Kamal Woodcraft', type:'Woodworking manufacturer', title:'Craft, brought closer to customers.', summary:'A clear, product-led website that introduces the workshop and makes it easier for customers to enquire.', image:'https://kamalwoodcraft.in/woodcraft/real-v2/workshop.webp', imageAlt:'Inside the Kamal Woodcraft workshop', href:'https://kamalwoodcraft.in/', tags:['Website design','Product showcase'] }
];
export function ClientShowcase() {
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % clients.length), 8000);
    return () => window.clearInterval(timer);
  }, [paused]);
  const client = clients[active];
  const select = index => { setActive(index); setPaused(true); };
  return <section className="client-showcase" aria-labelledby="client-heading"><div className="wrap">
    <div className="client-intro"><div><div className="eyebrow">SELECTED CLIENT WORK</div><h2 id="client-heading">Good work starts with <em>good partnerships.</em></h2></div><p>Different businesses, different ambitions. A shared focus on creating something useful and memorable.</p></div>
    <div className="client-feature" onMouseEnter={() => setPaused(true)}>
      <div className="client-feature-image"><img key={client.image} src={client.image} alt={client.imageAlt} loading="lazy"/><span className="client-image-label">SELECTED WORK <span> / 0{active + 1}</span></span></div>
      <div className="client-feature-copy"><div className="client-feature-top"><span>{client.type}</span><span>0{active + 1} / 0{clients.length}</span></div><h3>{client.title}</h3><p>{client.summary}</p><div className="client-feature-tags">{client.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="client-feature-link"><div><small>PROJECT FOR</small><strong>{client.name}</strong></div><a href={client.href} target="_blank" rel="noreferrer" aria-label={'Visit ' + client.name + ' website'}>Visit website <span>↗</span></a></div></div>
    </div>
    <div className="client-selector"><div className="client-tabs" role="group" aria-label="Select a client project">{clients.map((c,i)=><button key={c.name} className={i === active ? 'client-tab active' : 'client-tab'} aria-pressed={i === active} onClick={() => select(i)}><span className="client-tab-number">0{i + 1}</span><span><strong>{c.name}</strong><small>{c.type}</small></span><span className="client-tab-arrow">↗</span></button>)}</div><button className="client-play" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume automatic project rotation' : 'Pause automatic project rotation'}>{paused ? '▶' : 'Ⅱ'}<span>{paused ? 'Resume' : 'Pause'}</span></button></div>
  </div></section>;
}
const paths = {
 whatsapp:<><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.5 8.2c.2-.4.5-.4.7-.4h.4c.2 0 .3.1.4.4l.6 1.4c.1.2 0 .4-.1.5l-.5.6c.5 1 1.3 1.8 2.4 2.4l.6-.7c.1-.2.3-.2.5-.1l1.5.7c.2.1.3.2.3.4 0 .6-.3 1.2-.8 1.5-.5.3-1.1.3-1.8.1-2.2-.7-4.4-2.8-5.1-4.9-.3-.8.1-1.5.9-1.9Z"/></>,
 phone:<path d="M7.2 3.5 10 7l-1.6 2a14 14 0 0 0 6.6 6.6l2-1.6 3.5 2.8-.8 2.2c-.2.7-.9 1.1-1.6 1C10.5 19 5 13.5 4 5.9c-.1-.7.3-1.4 1-1.6l2.2-.8Z"/>,
 mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
 instagram:<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".7" fill="currentColor" stroke="none"/></>,
 facebook:<path d="M14 21v-8h3l.5-3H14V8c0-.9.4-1.5 1.8-1.5h1.9V3.8c-.4-.1-1.5-.2-2.7-.2-2.7 0-4.2 1.6-4.2 4.5V10H8v3h2.8v8"/>
};
const links = [
  ['whatsapp','WhatsApp','https://wa.me/919875631675'],['phone','Call','tel:+919875631675'],['mail','Email','mailto:koshivasolutions@gmail.com'],['instagram','Instagram','https://www.instagram.com/koshivasolutions/'],['facebook','Facebook','https://www.facebook.com/profile.php?id=61597644053851']
];
export function ContactLinks({ compact = false }) { return <div className={compact ? 'contact-icons compact' : 'contact-icons'} aria-label="Connect with Koshiva">{links.map(([icon,label,href])=><a key={label} href={href} aria-label={label} {...(href.startsWith('https:') ? {target:'_blank',rel:'noopener noreferrer'} : {})}><span className={'contact-icon '+icon}><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[icon]}</svg></span><span className="contact-icon-label">{label}<small>{icon === 'whatsapp' ? 'Chat with us' : icon === 'phone' ? 'Speak to us' : icon === 'mail' ? 'Send a message' : 'Follow along'}</small></span><span className="contact-arrow">↗</span></a>)}</div>; }
