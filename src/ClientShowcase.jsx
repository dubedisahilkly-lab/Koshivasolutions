import React, { useEffect, useState } from 'react';

const clients = [
  { initials:'CS', name:'CS Cinematics', type:'Creative studio', summary:'A cinematic home for a post-production studio’s work, services and enquiries.', href:'https://cscinematics.in/' },
  { initials:'KW', logo:'https://kamalwoodcraft.in/woodcraft/kamal-logo.webp', name:'Kamal Woodcraft', type:'Woodworking manufacturer', summary:'A digital showcase for a workshop, its products and customer enquiries.', href:'https://kamalwoodcraft.in/' }
];
export function ClientShowcase() {
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % clients.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused]);
  const client = clients[active];
  return <section className="client-showcase" aria-labelledby="client-heading"><div className="wrap"><div className="client-intro"><div><div className="eyebrow">THE PEOPLE BEHIND THE PROJECTS</div><h2 id="client-heading">Built together.<br/><em>Made to move forward.</em></h2></div><p>From creative studios to local manufacturers, we build digital experiences around the people and businesses they serve.</p></div></div><div className="client-ribbon" aria-label="Selected clients"><div className={'client-track' + (paused ? ' is-paused' : '')}>{[0,1].map(copy => <div className="client-group" key={copy} aria-hidden={copy === 1}>{[0,1,2].flatMap(repeat => clients.map(c => <div className="client-wordmark" key={repeat + c.name} aria-hidden={repeat > 0}><span className="client-monogram">{c.logo ? <img src={c.logo} alt="" loading="lazy"/> : <span aria-hidden="true">✳</span>}</span><span><b>{c.name}</b><small>{c.type}</small></span><i>✳</i></div>))}</div>)}</div></div><div className="wrap client-bottom"><button className="ribbon-pause" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? '▶ Resume movement' : 'Ⅱ Pause movement'}</button><div className="client-story"><div className="story-label"><span>SELECTED PARTNERSHIP</span><span>0{active + 1} / 0{clients.length}</span></div><div className="story-body"><div><p className="story-quote">{client.summary}</p><div className="story-person"><span className="story-avatar">{client.logo ? <img src={client.logo} alt="" loading="lazy"/> : <span aria-hidden="true">✳</span>}</span><span><b>{client.name}</b><small>{client.type} · Website project</small></span></div></div><a href={client.href} target="_blank" rel="noreferrer" className="story-visit">View their website ↗</a></div><div className="story-controls" aria-label="Choose a project"><button className="story-nav" aria-label="Previous project" onClick={() => setActive((active + clients.length - 1) % clients.length)}>←</button><span className="story-dots">{clients.map((c,i)=><button key={c.name} className={i === active ? 'active' : ''} aria-label={'Show ' + c.name} aria-pressed={i === active} onClick={() => setActive(i)}><span/></button>)}</span><button className="story-nav" aria-label="Next project" onClick={() => setActive((active + 1) % clients.length)}>→</button></div></div></div></section>;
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
