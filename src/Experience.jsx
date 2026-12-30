import React, { useEffect, useRef, useState } from 'react';
export function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 760px), (pointer: coarse)').matches) return;
    let alive = true;
    let cleanup = () => {};
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, triggerModule]) => {
      if (!alive) return;
      const gsap = gsapModule.gsap || gsapModule.default;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      let removePointer = () => {};
      const ctx = gsap.context(() => {
        gsap.utils.toArray('.heading, .portfolio-card, .service-hub-card, .article-card, .product-card, .steps article').forEach(el => {
          gsap.from(el, { opacity: 0, y: 32, duration: .75, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
        });
        const art = document.querySelector('.hero .art');
        if (art) {
          const x = gsap.quickTo(art, 'rotationY', { duration: .7, ease: 'power3' });
          const y = gsap.quickTo(art, 'rotationX', { duration: .7, ease: 'power3' });
          const move = e => { x((e.clientX / innerWidth - .5) * 8); y((.5 - e.clientY / innerHeight) * 6); };
          window.addEventListener('pointermove', move, { passive: true });
          removePointer = () => window.removeEventListener('pointermove', move);
        }
      });
      cleanup = () => { removePointer(); ctx.revert(); };
      if (!alive) cleanup();
    }).catch(() => {});
    return () => { alive = false; cleanup(); };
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
    if (now - lastSpark.current < 80 || !globe.current) return;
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
    <div className="earth-sphere" aria-hidden="true"><div className="earth-texture"><div className="earth-map-track"><img src="/images/earth-bluemarble.webp" alt="" width={1024} height={512} fetchPriority="high" decoding="async" draggable="false"/><img src="/images/earth-bluemarble.webp" alt="" width={1024} height={512} decoding="async" draggable="false"/></div><div className="earth-grid-track"><div className="earth-grid"><i className="earth-grid-latitude earth-grid-latitude-one"/><i className="earth-grid-latitude earth-grid-latitude-two"/><i className="earth-grid-longitude earth-grid-longitude-one"/><i className="earth-grid-longitude earth-grid-longitude-two"/></div><div className="earth-grid"><i className="earth-grid-latitude earth-grid-latitude-one"/><i className="earth-grid-latitude earth-grid-latitude-two"/><i className="earth-grid-longitude earth-grid-longitude-one"/><i className="earth-grid-longitude earth-grid-longitude-two"/></div></div></div><div className="earth-shade"/></div>
    <div className="earth-orbit earth-orbit-one" aria-hidden="true"><span className="earth-satellite"><i/><b/><i/></span></div>
    <div className="earth-orbit earth-orbit-two" aria-hidden="true"><span className="earth-satellite"><i/><b/><i/></span></div>
    <span className="earth-tag earth-tag-top">BLUE MARBLE · EARTH</span>
    <span className="earth-tag earth-tag-side">GLOBAL NETWORK <b>01 / 02</b></span>
    <div className="earth-readout" aria-hidden="true"><i/> ORBITAL SYSTEMS <span>ACTIVE</span></div>
  </div>;
}
export function ServiceParticles() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const page = canvasRef.current?.parentElement;
    if (!page || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const stars = new Set();
    let lastStar = 0;
    const move = event => {
      const now = performance.now();
      if (event.pointerType === 'touch' || now - lastStar < 110 || stars.size >= 10) return;
      lastStar = now;
      const bounds = page.getBoundingClientRect();
      const star = document.createElement('i');
      star.className = 'service-pointer-star';
      star.style.left = `${event.clientX - bounds.left}px`;
      star.style.top = `${event.clientY - bounds.top}px`;
      star.style.setProperty('--star-size', `${7 + Math.random() * 6}px`);
      star.style.setProperty('--star-color', ['#32d7ff', '#4c97ff', '#ff4472', '#ff8bb2'][Math.floor(Math.random() * 4)]);
      star.style.setProperty('--star-drift', `${Math.random() * 24 - 12}px`);
      page.appendChild(star);
      const timer = window.setTimeout(() => { star.remove(); stars.delete(entry); }, 850);
      const entry = { star, timer };
      stars.add(entry);
    };
    page.addEventListener('pointermove', move, { passive: true });
    return () => {
      page.removeEventListener('pointermove', move);
      stars.forEach(({ star, timer }) => { window.clearTimeout(timer); star.remove(); });
    };
  }, []);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (window.matchMedia('(max-width: 760px), (pointer: coarse)').matches) return;
    const page = canvas?.parentElement;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !page || !context) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowPower = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;
    const animate = !reduced && !lowPower;
    const pointer = { x: -1000, y: -1000, active: false };
    let particles = [];
    let width = 0;
    let height = 0;
    let ratio = 1;
    let frame = 0;
    let lastFrame = 0;
    let visible = true;

    const resize = () => {
      const bounds = page.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = lowPower ? 16 : Math.max(24, Math.min(42, Math.round(width * height / 56000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: .55 + Math.random() * .85,
        phase: Math.random() * Math.PI * 2,
        speed: .35 + Math.random() * .65,
        vx: (Math.random() - .5) * .12,
        vy: (Math.random() - .5) * .12,
        hue: [195, 210, 335, 350][Math.floor(Math.random() * 4)]
      }));
      paint(performance.now(), false);
    };
    const paint = (now, advance) => {
      context.clearRect(0, 0, width, height);
      if (pointer.active) {
        const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 150);
        glow.addColorStop(0, 'rgba(116, 160, 255, .075)');
        glow.addColorStop(1, 'rgba(116, 160, 255, 0)');
        context.fillStyle = glow;
        context.fillRect(pointer.x - 150, pointer.y - 150, 300, 300);
      }
      particles.forEach(star => {
        if (advance) {
          star.x += star.vx;
          star.y += star.vy;
          if (star.x < 0) star.x = width;
          if (star.x > width) star.x = 0;
          if (star.y < 0) star.y = height;
          if (star.y > height) star.y = 0;
        }
        const pulse = reduced ? .42 : .26 + (Math.sin(now * .001 * star.speed + star.phase) + 1) * .19;
        const distance = pointer.active ? Math.hypot(star.x - pointer.x, star.y - pointer.y) : Infinity;
        const near = distance < 130 ? (1 - distance / 130) * .45 : 0;
        const alpha = Math.min(.82, pulse + near);
        const radius = star.radius + near * 1.3;
        context.beginPath();
        context.arc(star.x, star.y, radius, 0, Math.PI * 2);
        context.fillStyle = `hsla(${star.hue}, 88%, ${near ? 82 : 76}%, ${alpha})`;
        context.shadowColor = `hsla(${star.hue}, 92%, 72%, ${alpha})`;
        context.shadowBlur = near ? 10 : 3;
        context.fill();
      });
      context.shadowBlur = 0;
    };
    const tick = now => {
      frame = 0;
      if (!visible || document.hidden || !animate) return;
      if (now - lastFrame >= 48) {
        paint(now, true);
        lastFrame = now;
      }
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (visible && !document.hidden && animate && !frame) frame = requestAnimationFrame(tick);
    };
    const onPointerMove = event => {
      const bounds = page.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= width && pointer.y <= height;
      if (reduced || lowPower) paint(performance.now(), false);
    };
    const onPointerLeave = () => { pointer.active = false; if (reduced || lowPower) paint(performance.now(), false); };
    const onVisibility = () => {
      if (document.hidden && frame) { cancelAnimationFrame(frame); frame = 0; }
      else start();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else if (frame) { cancelAnimationFrame(frame); frame = 0; }
    }, { threshold: 0 });
    const resizeObserver = new ResizeObserver(resize);
    observer.observe(page);
    resizeObserver.observe(page);
    page.addEventListener('pointermove', onPointerMove, { passive: true });
    page.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    resize();
    start();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      page.removeEventListener('pointermove', onPointerMove);
      page.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  return <canvas className="service-particle-field" ref={canvasRef} aria-hidden="true"/>;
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
  function openProducts() {
    const bounds = trigger.current?.getBoundingClientRect();
    if (bounds && dialog.current) {
      dialog.current.style.setProperty('--products-origin-x', `${bounds.left + bounds.width / 2 - window.innerWidth / 2}px`);
      dialog.current.style.setProperty('--products-origin-y', `${bounds.bottom + 14 - window.innerHeight / 2}px`);
    }
    setOpen(true);
  }
  return <><button className="products-trigger" ref={trigger} onClick={openProducts}>Products <span>↗</span></button><dialog className="products-dialog" ref={dialog} onClose={() => { setOpen(false); trigger.current?.focus(); }} onClick={e => { if (e.target === e.currentTarget) setOpen(false); }} aria-labelledby="products-title"><div className="products-head"><div><div className="eyebrow">BUILT BY KOSHIVA</div><h2 id="products-title">Ideas in <em>motion.</em></h2><p>Meet the products we’re building for a smarter way to work.</p></div><button className="products-close" aria-label="Close products" onClick={() => setOpen(false)}>✕</button></div><div className="products-grid">{products.map(p => <article className="product-card" key={p.name}><div className="product-top"><span>{p.label}</span><span>{p.number} / 02</span></div><div className="product-icon" aria-hidden="true">{p.icon}</div><h3>{p.name}</h3><p>{p.desc}</p><a href={'/#contact'} onClick={() => setOpen(false)}>Ask about {p.name} ↗</a></article>)}</div></dialog></>;
}
