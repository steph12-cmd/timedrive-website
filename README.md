# TimeDrive Website

Next.js 14 (App Router, TypeScript) + Tailwind CSS. Pages: Home, About, Services, Media Training, Portfolio, Contact.

## Run

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

## Where to edit things

- **All text, contact details, services, training programmes, portfolio and testimonials:** `lib/site.ts`
- **Colours:** `tailwind.config.ts` (`brand` = orange, `ink` = navy)
- **Logo:** `components/Logo.tsx` (temporary wordmark, swap for the real logo)

## Pre-launch checklist (placeholders not in the brief)

1. Phone, WhatsApp number (digits only, e.g. `2348012345678`), email, address, hours, social links: `site` in `lib/site.ts`
2. Real logo and brand colours
3. Portfolio: replace the 12 sample items with real projects and add `image` paths (put files in `/public/portfolio/` and use `/portfolio/name.jpg`, or use Cloudinary URLs)
4. Testimonials: replace the 3 sample quotes
5. Training programmes: confirm durations, formats and skills
6. Set `SHOW_PLACEHOLDER_TAGS = false` in `lib/site.ts` to hide the "Sample" badges
7. Set `NEXT_PUBLIC_SITE_URL` to the live domain

## Enquiry emails

Forms POST to `/api/enquiry`, which emails the team through [Resend](https://resend.com) (free tier). Set these in `.env.local` and in Vercel project settings:

```
RESEND_API_KEY=...
ENQUIRY_TO_EMAIL=hello@timedrive.com
ENQUIRY_FROM_EMAIL=TimeDrive Website <onboarding@resend.dev>
```

Without a key the form shows a friendly error and visitors can use the "Send via WhatsApp instead" button, which opens WhatsApp with their details prefilled. After a successful submit they are also offered "Continue on WhatsApp".

## Deploy

Push to GitHub, import into Vercel, add the env vars above, deploy.
