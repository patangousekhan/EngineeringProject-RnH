# RnH Engineering & Projects — Website

Corporate website for **RnH Engineering & Projects Private Limited** — engineering, fabrication, erection, testing and maintenance from concept to commissioning.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS 4** and **Framer Motion**. All copy and imagery come from the official company profile (Rv4).

## Quick start

```bash
npm install
npm run dev        # http://127.0.0.1:3457
npm run build && npm start   # production
```

## Editing content

Everything shown on the site lives in `src/lib/content.ts`:

| What | Where in `content.ts` |
| --- | --- |
| Company details, offices, contacts | `company` |
| Directors and their messages | `directors` |
| Services (title, image, description, "Explore more" list) | `services` |
| Capabilities & areas of work | `capabilityBlocks`, `workAreas` |
| Industries (with images) | `industries` |
| Project portfolio | `projects` — empty for now; add entries and the cards appear |
| Client logos | `clients` — empty for now |
| ISO certificates | `qhse.showCertifications` — **off** until certificates are confirmed |
| Social links (footer) | `company.social` — empty, shown only when added |

## Contact form

The form posts to `POST /api/contact` (validated on both client and server, same-origin only, with a honeypot for bots).

To deliver enquiries, set an environment variable on the server:

```
CONTACT_WEBHOOK_URL=https://...   # any endpoint that accepts a JSON POST
```

This works with Formspree, a Make / Zapier webhook, or your own CRM endpoint. Until it is set, the form tells the visitor that online submission isn't connected and offers a one-click pre-filled email to `info.rnheprojects@gmail.com`. It never shows a false "sent" message.

## Structure

```
src/
  app/                 layout (fonts, SEO, intro curtain), page, /api/contact
  components/
    layout/            header (sticky, scroll-spy), footer, back-to-top
    sections/          hero, about, vision, leadership, why-choose, services,
                       capabilities, testing, industries, process, qhse,
                       portfolio, cta-band, contact
    motion.tsx         Reveal, Stagger, ImageReveal, SplitWords, Parallax
    icons.tsx          icon map used by content.ts
  lib/content.ts       all site copy
  lib/enquiry.ts       shared form validation
public/
  hero-workshop.jpeg   hero background (original, unchanged)
  images/              photos extracted from the company profile PDF
```

## Notes

- Animations respect the visitor's "reduce motion" setting.
- Map embeds point to town level (Kampli / Toranagallu). Replace `mapQuery` in `content.ts` with exact coordinates once confirmed.
