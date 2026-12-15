# v5: landing-page approach, component by component

## Personal brand (owner brief, 2026-12-15)

The site targets foreign clients as much as Malagasy ones. "Software engineer in Antananarivo" made him read as a local contractor. The brand is now:

- **Who:** Dylan Rakotonarivo, software and AI engineer. No city in the pitch.
- **Promise:** "Websites and AI agents that work for you."
- **Three pillars:** Build (websites, business apps), Automate (n8n, AI agents), Teach (training, guides, talks). The services and the shop hang off these.
- **Reasons to choose him:** live client projects, AI agents running in production (ADES, master thesis), 8 competition awards (4 first places), and a trainer and public speaker.
- **For foreign clients:** remote, French or English, UTC+3 (close to European hours), prices in euros with ariary underneath.
- **Launch highlight:** the "Nom de domaine gratuit" guide is featured in a site-wide banner, and gets the large tile on the home shop bento and in the shop.

## Why the v4 site reads as a mess

- **No visible sequence.** Eleven home sections all carry the same weight: hero, logos, paths, services, feature, shop, how, about, payment, FAQ, end. Nothing tells the reader where they are in the story.
- **Six card styles side by side:** dark covers, browser mockups, white rows, numbered pains, bento tiles and photo cards. The eye has no rule to learn.
- **Repeated proof.** MIEL appears three times, and the four services appear twice (paths, then services).
- **Two audiences mixed in every section:** the custom project (contact) and the shop (buy now).
- **Mobile is a stack of full-width images,** about 17 screens long. The menu button was broken.

## Story (home), seven beats

| # | Visitor question | Section | Component (source) | Why this component |
|---|---|---|---|---|
| 1 | Who is this, what do they make? | Hero | **Flip Words** (Aceternity) in the headline, plus a **3D Marquee** (Aceternity) of real screens | The rotating word names the four offers in one line. The tilted wall of real screens (client sites, n8n workflows, PDF guides) proves the range at a glance, with no stock image. |
| 2 | Can I trust them? | Proof strip | **Number Ticker** (Magic UI) and a client-name **Marquee** | Three verifiable numbers and four real names, in one line. |
| 3 | What can they do for me, for how much? | Services | **Features with Sticky Scroll** (Aceternity / Cult UI) on desktop; snap **Carousel** cards on mobile | The text scrolls while the real screenshot changes beside it: one screen for four services. Each service shows its price in ariary, with euros next to it. |
| 4 | Show me real work | Works | **Apple Cards Carousel** (Aceternity) with an **Expandable card** dialog | The tall cards use the real phone screenshots. Tapping a card opens the summary in place, then links to the case study. |
| 5 | I just need something now | Shop | **Bento Grid** (Magic UI) with a **Magic Card** cursor spotlight | Mixed tile sizes fit mixed products: PDF covers, real n8n canvases and a formation. Each price shows euros, with ariary small underneath. |
| 6 | How does it work, how do I pay? | Process | **Animated Tabs** (Aceternity) and a **Timeline** with a scroll-drawn line (Aceternity) | A tab switches between custom project and shop purchase. The line fills as the reader scrolls through the steps. The payment methods sit inside the shop path. |
| 7 | Who will I talk to? | About and CTA | **Bounce Cards** (React Bits) fan of real event photos; CTA panel with **Border Beam** (Magic UI) | The photo fan makes the prizes tangible without a long list. The single moving border draws the eye to the final action. |

The FAQ stays as an animated accordion. The navigation becomes a **Resizable Navbar** (Aceternity) that shrinks into a floating pill on scroll. On mobile, a full-screen sheet menu replaces the broken one.

## Other pages, same vocabulary

- **Services hub:** sticky-scroll services, then the timeline, then the FAQ.
- **Service page:** a **Safari** browser frame and **iPhone** mockup (Magic UI) for the proof, a hover-feature grid for "is this you?", and pricing cards with Ar.
- **Works hub:** **Focus Cards** (Aceternity): hover focuses one project and blurs the rest.
- **Case study:** **Container Scroll** (Aceternity) with the long full-page screenshot scrolling inside the frame.
- **Shop:** **Animated Tabs** filter and **Magic Cards**.
- **Product page:** **Lens** (Magic UI) to zoom into PDF pages and n8n canvases, so the buyer can read before buying.
- **About:** **Timeline** for the career and **Bounce Cards** for the prizes.

## Implementation rules

- All components are rewritten in plain CSS and JS (GSAP is already loaded). No React runtime ships.
- Only `transform` and `opacity` are animated. Each effect has a `prefers-reduced-motion` fallback.
- Prices: euros first, ariary below in small type, on every price.
- Copy: no "Antananarivo". Location is not a selling point.
