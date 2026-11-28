# Portfolio V5 — Interactive UX

Based on the supplied V4 ZIP, including the edited AA, MeetMatch and TEKVORA logos and approved content. Static HTML/CSS/JS, no build step or external animation library. Google Fonts are optional; system font fallbacks are included.

## Preview
Open index.html in a browser, or serve this directory with `python -m http.server 8000` and open http://localhost:8000.

## Add the video
The video is intentionally not included. Place your MP4 in `assets/meetmatch-demo-preview.mp4`. The Play demo button will load it on demand. If you prefer a different filename, update the video's `data-src` in index.html. If no file exists, the site displays a friendly message and the screenshot gallery remains usable. Use a public-safe version of the video without confidential candidate data.

## Interactions
- Sticky glass navigation, scroll progress, subtle hero entrance
- Services accordion and service-specific WhatsApp links
- MeetMatch scroll-linked screenshot walkthrough on desktop; swipe, arrow buttons and keyboard navigation; fullscreen screenshot dialog
- Expandable client proposal summaries, with proposal-stage labeling
- TEKVORA conceptual workflow animation
- Responsive layouts and reduced-motion support

All contact links and project branding from the supplied ZIP were retained. Review client disclosure permissions and the demo's personal data before publishing. The TEKVORA workflow is an illustration, not a deployed product screen.
