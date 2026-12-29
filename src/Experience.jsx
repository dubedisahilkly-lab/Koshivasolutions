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
export function PointerPaint() {
  const layer = useRef(null);
  useEffect(() => {
    const node = layer.current;
    if (!node || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const selector = '.hero .art, .visual, .service-photo, .portfolio-art, .client-feature-image, .process-editorial, .article-figure, .product-icon, .portfolio-card, .service-hub-card, .product-card, .client-story, .insight-cards > a';
    let frame = 0;
    let latestEvent;
    const move = event => {
      if (event.pointerType === 'touch') return;
      latestEvent = event;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const target = latestEvent.target instanceof Element ? latestEvent.target.closest(selector) : null;
        if (!target) { node.classList.remove('is-visible'); return; }
        const bounds = target.getBoundingClientRect();
        node.style.left = `${bounds.left}px`;
        node.style.top = `${bounds.top}px`;
        node.style.width = `${bounds.width}px`;
        node.style.height = `${bounds.height}px`;
        node.style.borderRadius = getComputedStyle(target).borderRadius;
        node.style.setProperty('--paint-x', `${latestEvent.clientX - bounds.left}px`);
        node.style.setProperty('--paint-y', `${latestEvent.clientY - bounds.top}px`);
        node.classList.add('is-visible');
      });
    };
    const leave = () => node.classList.remove('is-visible');
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    document.addEventListener('scroll', leave, { capture: true, passive: true });
    window.addEventListener('resize', leave, { passive: true });
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('scroll', leave, true);
      window.removeEventListener('resize', leave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="cursor-paint" ref={layer} aria-hidden="true"/>;
}
export function HeroGlobe() {
  const globe = useRef(null);
  const lastSpark = useRef(0);
  const timers = useRef(new Set());
  useEffect(() => () => {
    timers.current.forEach(timer => window.clearTimeout(timer));
  }, []);
  function releaseStar(event) {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const now = performance.now();
    if (now - lastSpark.current < 42 || !globe.current) return;
    lastSpark.current = now;
    const bounds = globe.current.getBoundingClientRect();
    const star = document.createElement('i');
    star.className = 'hero-spark';
    star.setAttribute('aria-hidden', 'true');
    star.style.left = `${event.clientX - bounds.left}px`;
    star.style.top = `${event.clientY - bounds.top}px`;
    star.style.setProperty('--spark-size', `${6 + Math.random() * 8}px`);
    star.style.setProperty('--spark-color', ['#f6f8ff', '#ff83b5', '#87dfff'][Math.floor(Math.random() * 3)]);
    star.style.setProperty('--spark-dx', `${Math.random() * 56 - 28}px`);
    star.style.setProperty('--spark-dy', `${Math.random() * 56 - 28}px`);
    globe.current.appendChild(star);
    const timer = window.setTimeout(() => { star.remove(); timers.current.delete(timer); }, 1150);
    timers.current.add(timer);
  }
  return <div className="art hero-globe" ref={globe} role="img" aria-label="A rotating view of Earth with two small orbiting satellites" onPointerMove={releaseStar}>
    <div className="globe-starfield" aria-hidden="true"/>
    <div className="earth-halo" aria-hidden="true"/>
    <div className="earth-sphere" aria-hidden="true"><div className="earth-texture"><div className="earth-map-track"><img src="/images/earth-bluemarble.png" alt="" draggable="false"/><img src="/images/earth-bluemarble.png" alt="" draggable="false"/></div></div><div className="earth-grid"><i className="earth-grid-latitude earth-grid-latitude-one"/><i className="earth-grid-latitude earth-grid-latitude-two"/><i className="earth-grid-longitude earth-grid-longitude-one"/><i className="earth-grid-longitude earth-grid-longitude-two"/></div><div className="earth-shade"/></div>
    <div className="earth-orbit earth-orbit-one" aria-hidden="true"><span className="earth-satellite"><i/><b/><i/></span></div>
    <div className="earth-orbit earth-orbit-two" aria-hidden="true"><span className="earth-satellite"><i/><b/><i/></span></div>
    <span className="earth-tag earth-tag-top">BLUE MARBLE · EARTH</span>
    <span className="earth-tag earth-tag-side">GLOBAL NETWORK <b>01 / 02</b></span>
    <div className="earth-readout" aria-hidden="true"><i/> ORBITAL SYSTEMS <span>ACTIVE</span></div>
  </div>;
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
