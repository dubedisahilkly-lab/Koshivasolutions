# Koshiva Solutions — Website

## Run locally
1. Install Node.js 22 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.

## Production build
Run `npm run build`. The deployable website is generated in `dist/`.

## GitHub Actions CI/CD

The workflow at `.github/workflows/deploy.yml` builds the site on pull requests and pushes to `main`. A push to `main` also deploys the build to Cloudflare Pages once the required GitHub configuration is present.

In GitHub, open **Settings → Secrets and variables → Actions** and add:

### Repository secrets
- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token with permission to deploy Cloudflare Pages projects.
- `CLOUDFLARE_ACCOUNT_ID`: your Cloudflare account ID.

### Repository variable
- `CLOUDFLARE_PAGES_PROJECT_NAME`: the exact Pages project name shown in your Cloudflare dashboard (Cloudflare → Workers & Pages → your Pages project). This is not necessarily your domain name.

After saving these values, push or merge a commit into `main`. GitHub Actions will build the site and deploy it to Cloudflare Pages. Pull requests run the build check but do not deploy.

If the project variable is missing, the build job still runs, but the deploy job is skipped.

## Meta Pixel
The Meta Pixel (ID: `3373048572897723`) is installed in `index.html` and tracks the initial `PageView`. Verify events in Meta Events Manager / Test Events after deployment. Ensure your privacy notice and consent practices meet the requirements applicable to your visitors.

## Before publishing
- Replace the text-only KS placeholder with your final transparent KS logo.
- Confirm `hello@koshivasolutions.com` is your working enquiry email.
- The contact form currently opens the visitor's email app using `mailto:`; connect a backend or form service for reliable lead capture.
- Add genuine projects, case studies, testimonials, company details, social links, privacy policy and terms.
- Check the wording, budget ranges and contact details before launch.

## Stack
React + Vite + responsive custom CSS. The abstract hero graphic is CSS-generated; no image assets are required.
