# Blog publishing setup

The journal uses a Cloudflare D1 database and an authenticated Pages Function. Existing articles remain available without the binding. Configure production and preview environments independently before publishing.

1. Create a D1 database in Cloudflare. Run `scripts/blog-schema.sql` against it with the Cloudflare dashboard or Wrangler. For a database already in use, run `scripts/blog-add-image-caption.sql` once before publishing image captions.
2. In the Pages project settings, add a D1 binding named `BLOG_DB` pointing to that database. Apply it to the desired environment and redeploy.
3. Add a long, randomly generated secret as the Pages environment secret `BLOG_API_TOKEN`. Keep it in n8n's credential store; never put it in browser code or a repository. Redeploy after changing bindings or secrets.
4. Publish with an HTTP Request node in n8n: POST `https://koshivasolutions.com/api/blog`, `Authorization: Bearer YOUR_SECRET`, and `Content-Type: application/json`. The same slug updates an existing post. A future `publishedAt` schedules visibility.

Example JSON body (image fields are optional):

```json
{
  "slug": "a-practical-guide-to-automation",
  "title": "A practical guide to automation",
  "category": "Business automation",
  "excerpt": "A short introduction to the article.",
  "content": "## A useful section\n\nStart with a clear paragraph. Use **bold**, *emphasis*, and concise copy where useful.\n\n- First practical step\n- Second practical step\n\n> A short pull quote can add emphasis.\n\nRead [the source](https://example.com/source).",
  "imageUrl": "https://example.com/article-cover.jpg",
  "imageAlt": "A team discussing an automation workflow",
  "imageCaption": "The team mapping the workflow before automating it.",
  "publishedAt": "2026-12-28T10:00:00.000Z"
}
```

`title`, `category`, `excerpt`, and `content` are required. The body supports paragraphs, `##`/`###` headings, ordered and unordered lists, blockquotes, **bold**, *italic*, inline code, and HTTPS/HTTP links. Raw HTML is rendered as text. Image URLs must be HTTPS and include descriptive `imageAlt`; `imageCaption` is optional and shown as a figure caption. Host images in a public HTTPS image service (for example, upload them from n8n to your own object storage first) and pass the resulting URL. Direct binary image uploads are not included. `publishedAt` is optional and defaults to the current time; slugs use lowercase letters, numbers, and hyphens. The public GET endpoint returns up to 100 published articles. Changes to article content do not require a website rebuild. Protect and rotate the token if exposed. This endpoint does not provide deletion, editorial review, or draft management.

For a beginner-friendly walkthrough of the n8n Webhook → HTTP Request workflow, testing, and going live, see [`N8N_BLOG_WORKFLOW_GUIDE.md`](N8N_BLOG_WORKFLOW_GUIDE.md).
