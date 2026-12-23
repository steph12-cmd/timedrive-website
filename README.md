# TimeDrive Website

Next.js 14 (App Router, TypeScript) + Tailwind CSS. Pages: Home, About, Services, Training, Portfolio, Contact.

## Run

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

## Where to edit things

- **All text, contact details, services, training programmes, portfolio and testimonials:** `lib/site.ts`
- **Colours (taken from the logo, orange + blue):** `tailwind.config.ts`
- **Logo:** `public/logo.jpg` (used by `components/Logo.tsx`). Favicon: `app/icon.png`

## Still needed from the client (not in the brief)

1. Social media links: add them to `socials` in `lib/site.ts` and they appear in the footer and contact page
2. Portfolio: replace the 12 sample items with real projects and add `image` paths (put files in `/public/portfolio/` and use `/portfolio/name.jpg`, or use Cloudinary URLs)
3. Testimonials: replace the 3 sample quotes
4. Training programmes: the names are from the brief, but descriptions, skills, durations and formats are sample text. Confirm them
5. About page: company values and "approach" steps are sample text
6. A higher-resolution or vector (SVG/PNG with transparent background) logo. The supplied JPEG is small, so it can look soft on large or high-density screens
7. Then set `SHOW_PLACEHOLDER_TAGS = false` in `lib/site.ts` to hide the "Sample" badges

## Enquiry emails

Forms POST to `/api/enquiry`, which emails the team through [Resend](https://resend.com) (free tier). Set these in `.env.local` and in Vercel project settings:

```
RESEND_API_KEY=...
ENQUIRY_TO_EMAIL=info@timedrive.net
ENQUIRY_FROM_EMAIL=TimeDrive Website <onboarding@resend.dev>
```

Without a key the form shows a friendly error and visitors can use the "Send via WhatsApp instead" button, which opens WhatsApp with their details prefilled. After a successful submit they are also offered "Continue on WhatsApp".

Note: until a domain is verified in Resend, it can only send to the email you registered with. Verify `timedrive.net` in Resend to send from your own address.

## Deploy

Push to GitHub, import into Vercel, add the env vars above, deploy.
