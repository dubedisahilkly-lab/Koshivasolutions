import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { servicesData } from '../src/services.js';

const root = process.cwd();
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const pageShell = ({title,description,path,body,schema}) => {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, '<title>'+esc(title)+'</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="'+esc(description)+'" />')
    .replace(/<meta property="og:title"[^>]*>/, '<meta property="og:title" content="'+esc(title)+'" />')
    .replace(/<meta property="og:description"[^>]*>/, '<meta property="og:description" content="'+esc(description)+'" />')
    .replace(/<meta property="og:url"[^>]*>/, '<meta property="og:url" content="https://koshivasolutions.com'+path+'" />')
    .replace('</head>', '<link rel="canonical" href="https://koshivasolutions.com'+path+'" />\n<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>\n</head>')
    .replace('<div id="root"></div>', '<div id="root">'+body+'</div>');
  return html;
};
const header = '<header class="header"><a class="brand" href="/"><span class="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a><nav class="nav page-nav"><a href="/services">Services</a><a href="/portfolio">Portfolio</a><a href="/blog">Insights</a><a class="navcta" href="/#contact">Start a project ↗</a></nav></header>';
const footer = '<footer><div class="wrap footer-grid"><div class="footer-brand"><a class="brand" href="/"><span class="mark">KS</span><span>KOSHIVA<small>SOLUTIONS</small></span></a><p>Technology that moves<br/>your business forward.</p></div><div class="footer-col"><b>Explore</b><a href="/services">Services</a><a href="/portfolio">Portfolio</a><a href="/blog">Insights & blog</a></div><div class="footer-col"><b>Contact</b><a href="mailto:koshivasolutions@gmail.com">koshivasolutions@gmail.com ↗</a><span>Kalyani, West Bengal, India</span></div></div></footer>';
const serviceBody = s => header+'<main class="service-page"><section class="service-hero wrap"><div class="eyebrow"><a href="/services">SERVICES</a> / '+esc(s.category.toUpperCase())+'</div><h1>'+esc(s.h1)+'</h1><p class="service-lead">'+esc(s.intro)+'</p><div class="actions"><a class="btn primary" href="/#contact">Discuss your project ↗</a><a class="btn quiet" href="/portfolio">Explore our work →</a></div><div class="service-proof"><span>Business-first planning</span><span>Built around your workflow</span><span>Based in India · Working worldwide</span></div></section><section class="service-overview wrap"><div><div class="eyebrow">THE RIGHT APPROACH</div><h2>Technology should solve <em>real problems.</em></h2></div><div><p>'+esc(s.overview)+'</p><p>'+esc(s.audience)+'</p></div></section><section class="service-capabilities"><div class="wrap"><div class="eyebrow">WHAT THIS SERVICE CAN INCLUDE</div><h2>Practical capabilities. <em>Clear priorities.</em></h2><div class="service-cap-grid">'+s.capabilities.map((x,i)=>'<article><small>'+String(i+1).padStart(2,'0')+'</small><h3>'+esc(x)+'</h3></article>').join('')+'</div></div></section><section class="service-outcomes wrap"><div><div class="eyebrow">THE BUSINESS VALUE</div><h2>Designed to make work <em>more effective.</em></h2><p>Every project is scoped around the needs of your organisation. Depending on the agreed requirements, the work can help you:</p></div><ul>'+s.outcomes.map(x=>'<li>↗ <span>'+esc(x)+'</span></li>').join('')+'</ul></section><section class="service-process"><div class="wrap"><div class="eyebrow">HOW WE WORK</div><h2>A clear path from <em>idea to implementation.</em></h2><div class="service-process-grid">'+s.process.map((x,i)=>'<article><small>STEP '+String(i+1).padStart(2,'0')+'</small><p>'+esc(x)+'</p></article>').join('')+'</div></div></section><section class="service-faq wrap"><div class="eyebrow">COMMON QUESTIONS</div><h2>What you may want <em>to know.</em></h2><div class="service-faq-grid">'+s.faqs.map(([q,a])=>'<article><h3>'+esc(q)+'</h3><p>'+esc(a)+'</p></article>').join('')+'</div></section><section class="service-bottom-cta wrap"><div><div class="eyebrow">READY TO MOVE FORWARD?</div><h2>Let’s talk about <em>'+esc(s.title.toLowerCase())+'.</em></h2><p>Share your goals and the challenge you are trying to solve. We will help you work out a sensible next step.</p></div><a class="btn primary" href="/#contact">Start a conversation ↗</a></section></main>'+footer;
const hubBody = header+'<main class="inner-page wrap service-hub"><div class="eyebrow">KOSHIVA SOLUTIONS · OUR SERVICES</div><h1>Technology services for <em>your next stage of growth.</em></h1><p class="page-lead">Explore practical digital services for websites, automation, software, data and customer acquisition. Each engagement starts with your goals and the problem you need to solve.</p><div class="service-hub-grid">'+servicesData.map((s,i)=>'<a class="service-hub-card" href="/services/'+s.slug+'"><small>'+String(i+1).padStart(2,'0')+' · '+esc(s.category.toUpperCase())+'</small><h2>'+esc(s.title)+'</h2><p>'+esc(s.intro)+'</p><span>Explore service ↗</span></a>').join('')+'</div></main>'+footer;
const hubSchema = {"@context":"https://schema.org","@type":"CollectionPage","name":"Business Technology Services | Koshiva Solutions","url":"https://koshivasolutions.com/services/","description":"Explore web development, AI automation, software, data and digital growth services from Koshiva Solutions."};
const hubDir = join(dist,'services'); mkdirSync(hubDir,{recursive:true});
writeFileSync(join(hubDir,'index.html'),pageShell({title:'Business Technology Services | Koshiva Solutions',description:'Explore web development, AI automation, software, data and digital growth services from Koshiva Solutions.',path:'/services/',body:hubBody,schema:hubSchema}));
for (const s of servicesData) {
  const path = '/services/'+s.slug+'/';
  const schema = [
    {"@context":"https://schema.org","@type":"Service","name":s.title,"serviceType":s.title,"description":s.metaDescription,"provider":{"@type":"Organization","name":"Koshiva Solutions","url":"https://koshivasolutions.com/"},"areaServed":[{"@type":"Country","name":"India"},{"@type":"Place","name":"Worldwide"}],"url":"https://koshivasolutions.com"+path},
    {"@context":"https://schema.org","@type":"FAQPage","mainEntity":s.faqs.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))}
  ];
  const dir=join(dist,'services',s.slug); mkdirSync(dir,{recursive:true});
  writeFileSync(join(dir,'index.html'),pageShell({title:s.metaTitle,description:s.metaDescription,path,body:serviceBody(s),schema}));
}
const urls=['https://koshivasolutions.com/','https://koshivasolutions.com/portfolio/','https://koshivasolutions.com/blog/','https://koshivasolutions.com/services/',...servicesData.map(s=>'https://koshivasolutions.com/services/'+s.slug+'/')];
writeFileSync(join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
writeFileSync(join(dist,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: https://koshivasolutions.com/sitemap.xml\n');
console.log('Generated '+(servicesData.length+1)+' SEO service pages and sitemap.');
