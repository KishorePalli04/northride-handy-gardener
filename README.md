# North Ryde Handy Gardener — Landing Page

A clean, responsive, SEO-friendly landing page for **North Ryde Handy Gardener**, a local lawn and garden care business in North Ryde, Sydney NSW.

## Project structure

```
.
├── index.html        # Single-page site: hero, services, why-us, contact
├── css/
│   └── styles.css    # All styling (mobile-first, no framework)
├── js/
│   └── main.js       # Footer year + sticky call bar behaviour
└── README.md
```

## Features

- **Conversion-focused**: click-to-call buttons throughout, plus a sticky "Call Now" bar on mobile (hidden automatically when the contact section's own CTA is on screen).
- **Local SEO**: "North Ryde" and "Sydney" in the title, headings and meta description; `LocalBusiness` JSON-LD structured data with the 4.9★ / 60-review aggregate rating.
- **Trust signals**: star rating badge in the hero and a dedicated "Why Us" section.
- **Responsive**: mobile-first layout with no dependencies beyond Google Fonts.

## Running locally

It's a static site — open `index.html` in a browser, or serve it:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Before going live

- Update the `canonical` URL in `index.html` to the real domain.
- Add real photos of completed work (a gallery section is a natural next step).
- Consider adding a contact form as an alternative to phone calls.
