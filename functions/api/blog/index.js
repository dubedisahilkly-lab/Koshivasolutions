const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers });

export async function onRequestGet({ env }) {
  if (!env.BLOG_DB) return json({ posts: [], configured: false });
  try {
    const { results } = await env.BLOG_DB.prepare('SELECT slug, title, category, excerpt, content, image_url AS imageUrl, image_alt AS imageAlt, published_at AS publishedAt FROM blog_posts WHERE published_at <= ? ORDER BY published_at DESC LIMIT 100').bind(new Date().toISOString()).all();
    return json({ posts: results, configured: true });
  } catch { return json({ error: 'Unable to load articles.' }, 503); }
}

export async function onRequestPost({ request, env }) {
  if (!env.BLOG_DB || !env.BLOG_API_TOKEN) return json({ error: 'Publishing is not configured.' }, 503);
  const supplied = request.headers.get('Authorization') || '';
  // Digest first so comparison has a fixed length; avoid leaking the secret in logs or responses.
  const encoder = new TextEncoder();
  const digest = async value => new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
  const [a, b] = await Promise.all([digest(supplied), digest(`Bearer ${env.BLOG_API_TOKEN}`)]);
  let difference = 0; for (let i = 0; i < a.length; i++) difference |= a[i] ^ b[i];
  if (difference !== 0) return json({ error: 'Unauthorized.' }, 401);
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return json({ error: 'Use application/json.' }, 415);
  if (Number(request.headers.get('Content-Length') || 0) > 100000) return json({ error: 'Article is too large.' }, 413);
  let data; try { const text = await request.text(); if (text.length > 100000) return json({ error: 'Article is too large.' }, 413); data = JSON.parse(text); } catch { return json({ error: 'Invalid JSON.' }, 400); }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return json({ error: 'Expected an article object.' }, 400);
  const field = name => typeof data[name] === 'string' ? data[name].trim() : '';
  const slug = field('slug'), title = field('title'), category = field('category'), excerpt = field('excerpt'), content = field('content'), imageUrl = field('imageUrl'), imageAlt = field('imageAlt');
  if (['automation', 'website', 'software'].includes(slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100 || !title || title.length > 160 || !category || category.length > 80 || !excerpt || excerpt.length > 500 || !content || content.length > 50000 || imageAlt.length > 250) return json({ error: 'Invalid article fields. Check the publishing documentation.' }, 400);
  if (imageUrl) { try { if (new URL(imageUrl).protocol !== 'https:' || imageUrl.length > 2000 || !imageAlt) throw new Error(); } catch { return json({ error: 'Images require a valid HTTPS imageUrl and imageAlt.' }, 400); } }
  const date = data.publishedAt ? new Date(data.publishedAt) : new Date();
  if (Number.isNaN(date.getTime())) return json({ error: 'Invalid publishedAt.' }, 400);
  const now = new Date().toISOString();
  try {
    await env.BLOG_DB.prepare('INSERT INTO blog_posts (slug,title,category,excerpt,content,image_url,image_alt,published_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?) ON CONFLICT(slug) DO UPDATE SET title=excluded.title, category=excluded.category, excerpt=excluded.excerpt, content=excluded.content, image_url=excluded.image_url, image_alt=excluded.image_alt, published_at=excluded.published_at, updated_at=excluded.updated_at').bind(slug,title,category,excerpt,content,imageUrl || null,imageAlt || null,date.toISOString(),now).run();
    return json({ success: true, slug, url: `/blog#${slug}` });
  } catch { return json({ error: 'Unable to save article.' }, 503); }
}
