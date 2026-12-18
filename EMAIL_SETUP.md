# Website enquiry email setup

The contact form is handled by a Cloudflare Pages Function at `/api/contact`. It sends submissions to **koshivasolutions@gmail.com** through Resend. No email API key is stored in frontend code or GitHub.

## One-time activation required

1. Create/sign in to a Resend account at https://resend.com.
2. Add and verify the sending domain `koshivasolutions.com` in Resend. Add the DNS records Resend provides to the domain's DNS provider. Keep existing website and email records intact.
3. Create a Resend API key.
4. In Cloudflare Dashboard, open **Workers & Pages → your Pages project → Settings → Variables and Secrets**.
5. Add `RESEND_API_KEY` as an encrypted secret and paste the API key. Do not put this key in GitHub, source code, or a public message.
6. Optional: add `RESEND_FROM` as a text variable, e.g. `Koshiva Website <website@koshivasolutions.com>`. The sender domain must be verified in Resend. If omitted, the function uses that default.
7. Redeploy the Pages project after saving the secret.

## Test

Submit the live website form with a test enquiry. Confirm the message arrives at koshivasolutions@gmail.com. Replying to the notification should address the visitor because the function sets the visitor's email as Reply-To.

The API route validates fields, escapes email HTML, checks the request origin, and includes a hidden honeypot field. The form displays a success message only after the email provider accepts the message. This does not guarantee inbox placement; check spam and Resend delivery logs during testing.
