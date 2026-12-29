import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.heading, .portfolio-card, .service-hub-card, .article-card, .product-card, .steps article').forEach(el => {
        gsap.from(el, { opacity: 0, y: 32, duration: .75, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      });
      const art = document.querySelector('.hero .art');
      if (art && window.matchMedia('(pointer:fine)').matches) {
        const x = gsap.quickTo(art, 'rotationY', { duration: .7, ease: 'power3' });
        const y = gsap.quickTo(art, 'rotationX', { duration: .7, ease: 'power3' });
        const move = e => { x((e.clientX / innerWidth - .5) * 8); y((.5 - e.clientY / innerHeight) * 6); };
        window.addEventListener('pointermove', move, { passive: true });
        return () => window.removeEventListener('pointermove', move);
      }
    });
    return () => ctx.revert();
  }, []);
  return null;
}
export function PointerWords({ children }) {
  const words = children.split(/(\s+)/);
  function move(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  }
  return <span className="pointer-words" onPointerMove={move} aria-label={children}><span className="pointer-words-visual" aria-hidden="true">{words.map((word, index) => /^\s+$/.test(word) ? word : <span className="pointer-word" key={index}>{word}</span>)}</span></span>;
}
const products = [
  { name: 'Camera AI', number: '01', label: 'INTELLIGENT VISION', desc: 'Explore how AI-powered camera technology can support your business. Talk to our team about your use case and product capabilities.', icon: '◉' },
  { name: 'Pilot', number: '02', label: 'BUSINESS SOFTWARE', desc: 'Bring billing, inventory, customer dues and supplier payments together in a practical business workflow.', icon: '⌁' }
];
export function Products() {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);
  return <><button className="products-trigger" ref={trigger} onClick={() => setOpen(true)}>Products <span>↗</span></button><dialog className="products-dialog" ref={dialog} onClose={() => { setOpen(false); trigger.current?.focus(); }} onClick={e => { if (e.target === e.currentTarget) setOpen(false); }} aria-labelledby="products-title"><div className="products-head"><div><div className="eyebrow">BUILT BY KOSHIVA</div><h2 id="products-title">Ideas in <em>motion.</em></h2><p>Meet the products we’re building for a smarter way to work.</p></div><button className="products-close" aria-label="Close products" onClick={() => setOpen(false)}>✕</button></div><div className="products-grid">{products.map(p => <article className="product-card" key={p.name}><div className="product-top"><span>{p.label}</span><span>{p.number} / 02</span></div><div className="product-icon" aria-hidden="true">{p.icon}</div><h3>{p.name}</h3><p>{p.desc}</p><a href={'/#contact'} onClick={() => setOpen(false)}>Ask about {p.name} ↗</a></article>)}</div></dialog></>;
}
