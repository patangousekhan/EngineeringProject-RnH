# RnH Engineering & Projects — Website

Corporate website for **RnH Engineering & Projects Private Limited** — engineering, fabrication, erection, testing and maintenance from concept to commissioning.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS 4** and **Framer Motion**. Copy comes from the official company profile (Rv4). Photographs in `public/photos/` are illustrative stock photos from Unsplash (free under the Unsplash License); the site says so in the footer. Replace them with real project photos when available.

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
| Social links (footer) | `company.social` — LinkedIn |
| CIN and GSTIN | `company.cin`, `company.gstin` |
| Industry typical scope | `industries[].scope` |

## Contact form

The enquiry form posts straight from the browser to [Web3Forms](https://web3forms.com), which emails each enquiry to the inbox linked to the access key in `src/lib/enquiry.ts`. The key is designed to be public. Spam is filtered with Web3Forms' `botcheck` honeypot.

On success the visitor sees a confirmation popup and the form is cleared. On failure they see the error with one-click email and call options.

## Structure

```
src/
  app/                 layout (fonts, SEO, intro curtain), pages, /privacy, /terms
  components/
    layout/            header (sticky, scroll-spy), footer, back-to-top
    sections/          hero, about, vision, leadership, services,
                       capabilities, testing, industries, process, qhse,
                       portfolio, cta-band, contact
    motion.tsx         Reveal, Stagger, ImageReveal, SplitWords, Parallax
    icons.tsx          icon map used by content.ts
  lib/content.ts       all site copy
  lib/enquiry.ts       form validation and Web3Forms settings
  lib/seo.ts           per-page title, description and sharing tags
public/
  photos/              illustrative HD photos (Unsplash)
  images/              logos
```

## Notes

- Animations respect the visitor's "reduce motion" setting.
- Map embeds point to town level (Kampli / Toranagallu). Replace `mapQuery` in `content.ts` with exact coordinates once confirmed.
