# Blog publishing setup

The journal uses a Cloudflare D1 database and an authenticated Pages Function. Existing articles remain available without the binding. Configure production and preview environments independently before publishing.

1. Create a D1 database in Cloudflare. Run `scripts/blog-schema.sql` against it with the Cloudflare dashboard or Wrangler.
2. In the Pages project settings, add a D1 binding named `BLOG_DB` pointing to that database. Apply it to the desired environment and redeploy.
3. Add a long, randomly generated secret as the Pages environment secret `BLOG_API_TOKEN`. Keep it in n8n's credential store; never put it in browser code or a repository. Redeploy after changing bindings or secrets.
4. Publish with an HTTP Request node in n8n: POST `https://koshivasolutions.com/api/blog`, `Authorization: Bearer YOUR_SECRET`, and `Content-Type: application/json`. The same slug updates an existing post. A future `publishedAt` schedules visibility.

Example JSON body:

```json
{
  "slug": "a-practical-guide-to-automation",
  "title": "A practical guide to automation",
  "category": "Business automation",
  "excerpt": "A short introduction to the article.",
  "content": "First paragraph.\n\nSecond paragraph.",
  "imageUrl": "https://example.com/article-cover.jpg",
  "imageAlt": "A team discussing an automation workflow",
  "publishedAt": "2026-12-28T10:00:00.000Z"
}
```

The endpoint accepts plain text, with blank lines separating paragraphs; HTML is displayed as text. Host images on an HTTPS image service you control and pass its public URL and descriptive alt text. Image binary uploads are not included. `publishedAt` is optional and defaults to the current time; slugs use lowercase letters, numbers, and hyphens. The public GET endpoint returns up to 100 published articles. Changes to the database do not require a website rebuild. Protect and rotate the token if exposed. This endpoint does not provide deletion, editorial review, or draft management.
