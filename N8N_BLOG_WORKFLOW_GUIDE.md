# Beginner guide: publish a Koshiva blog post with n8n

This guide builds one n8n workflow that accepts a post from another app, sends it to the Koshiva blog API, and returns the API result to the caller.

```text
Your app / Postman
        ↓ POST JSON
n8n Webhook (protected)
        ↓
n8n HTTP Request (Koshiva API)
        ↓
Koshiva blog post appears on /blog
```

## Before you start

Ask the site owner for the **BLOG_API_TOKEN** from Cloudflare Pages. It is the secret used by n8n to publish posts. Do not put it in a URL, workflow text field, sample payload, or public repository. Save it as an n8n credential.

Captions need the D1 database migration to have been run once: `scripts/blog-add-image-caption.sql`. If it has not been run, the API returns a clear 503 error when a post includes an image caption.

Images must already be available at a public **HTTPS URL**. For example, upload the image to your approved image or object storage first, then send its URL. This API does not accept a raw image attachment directly.

## Part 1: create the workflow

1. In n8n, create a workflow named **Koshiva Blog Publisher**.
2. Add a **Webhook** trigger node.
3. Set these values:

   | Setting | Value |
   | --- | --- |
   | HTTP Method | `POST` |
   | Path | `koshiva-blog-publish` |
   | Authentication | `Header Auth` |
   | Respond | `When Last Node Finishes` |
   | Response Data | `First Entry JSON` |

4. In the Webhook node, create a new Header Auth credential:
   - **Name:** `x-koshiva-publisher-key`
   - **Value:** make a new long random secret and share it only with the systems allowed to submit posts.

   This is a separate secret from `BLOG_API_TOKEN`. The first secret protects the n8n webhook; the API token lets n8n publish to the Koshiva site.

5. Add an **HTTP Request** node after the Webhook node.

## Part 2: configure the Koshiva API request

Set the HTTP Request node as follows:

| Setting | Value |
| --- | --- |
| Method | `POST` |
| URL | `https://koshivasolutions.com/api/blog` |
| Authentication | `Generic Credential Type` → `Bearer Auth` |
| Send Body | On |
| Body Content Type | `JSON` |
| Specify Body | `Using JSON` |

Create a **Bearer Auth** credential named **Koshiva Blog API**. Paste the Cloudflare `BLOG_API_TOKEN` into its **Bearer Token** field. Do not type the word `Bearer` before the token; n8n adds that prefix.

In the JSON body field, switch the field to **Expression** and paste this mapping. It reads the incoming request body from the Webhook node and forwards the supported blog fields:

```javascript
={{ {
  "slug": $json.body.slug,
  "title": $json.body.title,
  "category": $json.body.category,
  "excerpt": $json.body.excerpt,
  "content": $json.body.content,
  "imageUrl": $json.body.imageUrl,
  "imageAlt": $json.body.imageAlt,
  "imageCaption": $json.body.imageCaption,
  "publishedAt": $json.body.publishedAt
} }}
```

The last three fields are optional. If the sending app has no image or scheduled date, it can leave those keys out. The API publishes immediately when `publishedAt` is not supplied. A future ISO date/time schedules the post to appear at that time.

## Part 3: test the workflow

1. Open the Webhook node and select **Listen for Test Event** (or **Execute workflow**, depending on your n8n version). Copy its **Test URL**. The test URL only listens while this step is active.
2. In Postman, make a request with:

   - Method: `POST`
   - URL: the n8n **Test URL**
   - Header `Content-Type`: `application/json`
   - Header `x-koshiva-publisher-key`: the value saved in the Webhook Header Auth credential
   - Body: `raw` → `JSON`, using the example below

```json
{
  "slug": "n8n-first-test-post",
  "title": "A practical first article",
  "category": "Business automation",
  "excerpt": "A short introduction shown below the title.",
  "content": "## Start with the goal\n\nWrite in short paragraphs. Use **bold** for an important phrase and *italics* sparingly.\n\n- First useful point\n- Second useful point\n\n> A short quotation or takeaway can go here.\n\nRead [the related guide](https://example.com/guide).",
  "imageUrl": "https://images.example.com/blog/workflow.jpg",
  "imageAlt": "A person reviewing a business workflow on a laptop",
  "imageCaption": "Planning the workflow before automating it."
}
```

Replace the example image URL with a real public HTTPS image URL before sending. Without an image, remove `imageUrl`, `imageAlt`, and `imageCaption`.

3. Select **Send** in Postman. Check that both n8n nodes succeed. A successful response looks like:

```json
{
  "success": true,
  "slug": "n8n-first-test-post",
  "url": "/blog#n8n-first-test-post"
}
```

4. Open `https://koshivasolutions.com/blog` and confirm the title, image, caption, and formatted article look right. Published posts are public. Use a clearly labelled test post, then edit it by sending another request with the same slug and final content. The same slug updates the post.

## Part 4: make it live

1. After the test works, save the workflow and select **Publish** (or **Activate**, depending on your n8n version).
2. Open the Webhook node and copy the **Production URL**. Send that URL to the approved source app or person who will create posts.
3. The sender must use the same method, JSON body, and `x-koshiva-publisher-key` header as the test. The production URL works while the workflow is published; production runs appear under **Executions**.
4. Keep the Postman test URL for troubleshooting. Do not publish the webhook URL or its header secret in a public webpage.

## Fields and formatting

| Field | Required? | What to enter |
| --- | --- | --- |
| `slug` | Yes | Lowercase words separated by hyphens, such as `small-business-automation`. Use a new slug for a new post. |
| `title` | Yes | Article title, up to 160 characters. |
| `category` | Yes | Short category such as `Business automation`. |
| `excerpt` | Yes | Short summary shown under the title, up to 500 characters. |
| `content` | Yes | Article body. Use the Markdown styles below. |
| `imageUrl` | No | Public HTTPS URL of the image. |
| `imageAlt` | Required with image | Describe what is visible in the image for accessibility. |
| `imageCaption` | No | Optional caption displayed under the image. Requires the D1 caption migration. |
| `publishedAt` | No | ISO date/time, for example `2027-01-15T09:00:00.000Z`. Leave out to publish now. |

Supported body formatting:

- `## Heading` or `### Smaller heading`
- A blank line between paragraphs
- `- List item` or `1. Numbered item`
- `> Quote`
- `**bold**`, `*italic*`, and `` `inline code` ``
- `[link text](https://example.com)`

Do not send HTML tags. The blog safely displays HTML as text.

## Common problems

| What you see | Check this |
| --- | --- |
| n8n webhook returns 401 | The incoming `x-koshiva-publisher-key` value must match the Webhook Header Auth credential. |
| Koshiva API returns 401 | The HTTP Request node must use the correct `BLOG_API_TOKEN` Bearer Auth credential. |
| Koshiva API returns 400 | Check required fields, the lowercase hyphenated slug, and that any image URL starts with `https://`. An image needs `imageAlt`. |
| API returns 503 mentioning `blog-add-image-caption.sql` | The D1 database migration has not been run, or `BLOG_DB` / `BLOG_API_TOKEN` is not configured in Cloudflare Pages. Ask the site owner to check the D1 setup. |
| Webhook test URL returns 404 | Return to n8n and select **Listen for Test Event** again, then retry the test URL. |
| Workflow works with test URL but production is 404 | Publish/activate the workflow and copy the **Production URL**, not the Test URL. |
| Post succeeds but image does not appear | Open the image URL in a private browser window. It must load without login, use HTTPS, and be accessible to site visitors. |

## Official n8n references

- [Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)
- [HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/)
- [HTTP Request credentials](https://docs.n8n.io/integrations/builtin/credentials/httprequest/)

