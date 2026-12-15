# DESIGN.md: dylanrakotonarivo.com

Source of truth for the look of the site. The detailed specs live in `ux/` (PRD, sitemap, content, components, media); this file records the committed system and the latest slop audit.

## Discovery

- **Artifact:** personal business site combining a portfolio, service pages and a small shop (formations, guides, n8n automations).
- **Audience:** small businesses and teams in Madagascar and abroad, mostly on a phone, often paying by Mobile Money.
- **Primary actions:** "Prendre contact" (custom project) and "Visiter la boutique" (ready-made product).
- **Adjectives:** direct, concrete, warm, technical, local.

## Committed system

- **Aesthetic:** the Lemuria landing system: warm paper surfaces, night-brown sections, glass header, orange accent `#f2541b`. The owner chose it, so it is kept.
- **Type:** Bricolage Grotesque (display), Geist (body), Geist Mono (labels and prices).
- **Signature move:** real proof on every screen: client sites in browser and phone frames, real PDF pages on guide covers, and real n8n canvases on automation covers. No stock imagery.

## Slop audit: 2026-12-15 (mobile first, iPhone 13)

**Fixed in v4.1**

- The automation covers were empty dark cards that repeated the product title. They now show the real n8n workflow (`assets/wf-*.webp`), captured from the product files in a throwaway n8n instance.
- On the home page, MIEL appeared twice. The "Par où commencer" card now uses JK Glow, and the shop card shows a real workflow instead of "Guide PDF · PDF".
- The 01/02/03 markers on non-sequential items are gone (start paths and guarantees). The real steps keep their numbers.
- **Shop cards:** on mobile the price now sits under the title, which stops words breaking as "e-/mail".
- **Contact panel:** the copy button no longer covers the e-mail, and the phone number no longer wraps.
- **Footer:** link groups use two columns, so it is half as long, and the contact column is full width.
- **Tap targets:** breadcrumbs, footer links, form choice chips and the consent checkboxes now meet 24 px.
- Mono labels go up from 11 to 12 px on mobile.
- **Product buy bar:** it now shows whenever neither the buy box nor the footer is on screen, instead of covering the footer.

**Still open (recommendations, not done)**

- The home page is about 15,000 px tall on mobile (around 17 screens). Merging "Comment ça se passe" into the payment section, or the events carousel into "Qui travaille avec vous", would cut about 3 screens.
- A mono kicker sits above every section heading. Keep it where it orients the reader (shop, payment), and drop it where the heading already says it all.
- The hero pairs an eyebrow pill with a three-line headline. A shorter headline would read faster on a phone.
- The service cards stack four full-width images on mobile. A compact row (thumbnail and text), like the works list, would halve that block.
- The n8n node labels have no accents ("Declencheur", "terminees") because they come from the product files. Fixing them belongs in `business/n8n-produits`, followed by a new capture.

## Changelog

- 2026-12-15: v4.1, mobile audit, real workflow covers, fixes listed above.
