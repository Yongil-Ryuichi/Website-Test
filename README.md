# Samuel Kammerman — Portfolio

A dark, minimal, futuristic portfolio site. No frameworks, no build step —
pure HTML/CSS/JS, ready for GitHub Pages.

## Structure

```
index.html          Main page (hero, stats, about, work, beyond, contact)
gallery.html        Auto-updating media gallery
css/style.css       All styling (cursor, scrollbar, grain, animations)
js/main.js          Cursor, preloader, reveals, counters, clocks
js/gallery.js       Gallery loader (GitHub API + manifest fallback)
gallery/media/      Drop images & videos here — they show up on the Gallery page
```

## The small things

- Custom two-part cursor (dot + lagging ring, morphs on hover, "VIEW" on work items)
- Custom champagne-gold scrollbar
- Film-grain overlay
- Character-by-character hero type reveal with preloader counter
- Animated stat counters, scroll-triggered reveals, pausable marquee
- Live local-time clock in the nav and footer
- Custom text selection color
- Respects `prefers-reduced-motion`

## Updating the gallery

Upload images/videos to `gallery/media/` — the Gallery page lists the folder
automatically via the GitHub API. Direct upload link:
https://github.com/Yongil-Ryuichi/Website-Test/upload/main/gallery/media

## Hosting

Enable GitHub Pages (Settings → Pages → Deploy from branch) and the site is live.
