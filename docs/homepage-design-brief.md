# Ghana @ 70 Home Page — Initial Design Brief

## Purpose

Shape the Musicly template into a landing page for the Ghana @ 70 Homecoming Concert, featuring Burning Spear. The supplied reference is a visual direction: use its hierarchy, energy, and palette as inspiration without reproducing its exact layout, copy, or graphic treatment. Keep the existing template home composition available as a source of reusable sections and interaction patterns.

## Direction

- **Mood:** celebratory, premium, musical, and rooted in Ghanaian culture.
- **Base:** near-black and charcoal surfaces, with warm gold/yellow for actions and key details.
- **Accents:** restrained red, gold, and green drawn from the Ghana flag; reserve them for emphasis so the page stays readable.
- **Typography:** a bold display face for the event title, paired with a clean sans-serif for navigation, details, and body copy.
- **Shape and texture:** editorial blocks, thin gold rules, a few rounded media panels, and restrained palm/coastal imagery. Avoid turning every section into a card.

## First-pass page composition

1. **Header:** event mark at left, compact primary navigation, and one persistent “Buy tickets” action. At smaller widths, collapse navigation into the template's mobile menu pattern.
2. **Hero:** a wide, high-impact event introduction with the Ghana @ 70 branding, “Homecoming Concert,” Burning Spear as the featured artist, and a concise event summary. Show date and venue beside or immediately below the title. Primary action: ticket purchase. Secondary action: teaser/video.
3. **Event highlights:** a slim row of four or five proof points such as anniversary, music, venue, hospitality, and cultural experience.
4. **Navigation overview:** short links into concert programme, artist, tickets, experience, partners, and media. Keep it compact and scannable rather than copying the reference's dense multi-column sitemap.
5. **About and teaser:** a short editorial introduction paired with a video or event-preview panel.
6. **Updates:** a focused email signup area with clear consent and success/error states.
7. **Later homepage sections:** programme/line-up, artist profile, ticket options, venue and travel, partners, FAQs, and footer. These can be composed from reusable sections after the initial visual direction is approved.

## Available assets and constraints

- `public/new/burning-logo.png` is the transparent Ghana @ 70 Homecoming Concert artwork and is used as the site logo.
- `public/new/burn.png` is a Burning Spear wordmark with flame artwork, also on a solid gray background. Treat it as branding artwork, not as a performer photograph.
- `public/new/burning-spear.jpeg` is a JooMajo Entertainment mark on white, despite its filename. It is not an artist portrait or concert photo.
- No performer photograph, sunset/beach photo, teaser video, sponsor logos, or ticketing URL is present in `public/new` yet. Use existing template media only as temporary layout placeholders and replace it with approved event imagery before launch.
- The first homepage pass uses the date and venue visible in the supplied reference as provisional copy. Confirm them before treating them as event facts.

## Component and content approach

- Preserve the template's existing homepage composition in `src/components/home/TemplateHomepage.tsx`.
- Build the event-specific page as small sections with clear props and data separated from presentation. Likely units: `EventHeader`, `EventHero`, `EventHighlights`, `EventOverview`, `TeaserPanel`, `UpdatesSignup`, and `EventFooter`.
- Keep event facts and navigation labels in typed data modules, and keep shared buttons, containers, and icon treatments reusable.
- Make the hero and navigation responsive first. Ensure text remains legible over imagery, controls have visible focus states, and all artwork has meaningful alt text or is marked decorative.
- Avoid hard-coding ticket behavior until the client provides a destination or checkout flow.

## Suggested implementation sequence

1. Confirm event facts, preferred ticket destination, approved artist/event photography, and mobile priorities.
2. Create a small set of color, spacing, type, and button tokens scoped to the event home page.
3. Implement header and hero, using current assets cautiously and explicit image treatment.
4. Add event highlights and the about/teaser split, then the signup section.
5. Add responsive behavior and accessible interaction states; keep existing template components intact for reuse.
6. Review at desktop, tablet, and mobile widths, then replace placeholders as approved content arrives.

## First homepage pass

The current `/` page has an event-focused header, circular highlight marquee, animated Swiper hero, live event-day countdown, promotional-video teaser, event highlights, ticket categories, sponsor announcement, and newsletter registration section. The body uses Mukta and headings use Lato. The site header and footer use `public/new/burning-logo.png`. Hero images are discovered from `public/slider` through a small same-origin route; while that directory has no user slides, the hero uses the event logo as a fallback. Ticket booking, video playback, and newsletter signup await their respective destinations/assets/provider.

The primary navigation now has dedicated pages for Homecoming, the artist, the concert experience, tickets and VIP, venue and travel, partners, media, and contact. The Legend and The Experience are nested under The Homecoming menu. Unconfirmed ticket, venue, and event logistics are presented as pending details rather than invented information.

## Decisions to confirm before a polished visual pass

- Exact event date, venue name/address, and public-facing event title.
- Whether the anniversary is “Ghana @ 70” and the year/date shown in the reference are final.
- Ticket URL/provider and whether ticket pricing should appear on the home page.
- Approved performer photography and whether the supplied image assets have transparent/background-free versions.
- Required navigation items and the first launch scope for programme, partners, media, and travel content.
