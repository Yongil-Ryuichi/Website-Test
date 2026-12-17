# Samuel Kammerman

Personal site. No framework, no build step: plain HTML, CSS and JavaScript,
served as-is by GitHub Pages.

**The idea: a site plan at night.** The loud sections are live topographic
maps (WebGL): a faint survey sheet that lights up in brass under your cursor.
The projects are drawn as plan-view line drawings that
sketch themselves in. The footer is a drawing title block. Between the loud
sections, the whole page dims for the quiet ones.

## What's in it

- **Live terrain hero** (`js/topo.js`). A WebGL2 contour shader; the cursor raises a hill. It pauses off-screen, renders on demand with reduced motion, and falls back to a static pattern without WebGL.
  Four styles, set with `background` in `js/config.js` (preview any with `?bg=<name>`):
  `lantern` (default: faint map, the cursor shines a light on it), `stipple` (contours as survey dots),
  `calm` (the original drawing, quieter and slower) and `original` (full strength).
- **Plan drawings** (`js/plans.js`). One SVG per project, drawn line by line.
- **Case study pages** (`work/<slug>/`). One per project, with facts, role, a headline number, photos and a link to the next project.
- **⌘K / Ctrl K command menu**. Jump anywhere, open projects, copy your email, switch language. Press `/` too. It doubles as the mobile menu.
- **English / 日本語 / 한국어**. Every string is translated. The site remembers the choice, matches Japanese and Korean browsers automatically, and `?lang=ja` or `?lang=ko` links straight to a language.
- **Now and Off the clock**. What you're focused on, your sports ranked, and a golf scorecard with your handicap.
- **Gallery** (`gallery.html`). Lists `gallery/media/` automatically, with project filters and a keyboard-friendly lightbox.
- **The small things**: variable-font letters that widen on load and swell toward the cursor in the contact section, Pacific and Eastern clocks, page transitions, a 404 page ("This lot is vacant."), a share image, and full keyboard and reduced-motion support.

## Editing content

| To change | Edit |
| --- | --- |
| Projects, Now list, sports, golf | `js/data.js` (English, Japanese and Korean side by side) |
| Any interface wording | `js/i18n.js` |
| Email, LinkedIn, background style, gallery link on/off | `js/config.js` |
| Colors, type, layout | `css/style.css` (tokens at the top) |
| A project's drawing | `js/plans.js` |

After **adding, removing or renaming a project**, regenerate the page shells:

```bash
node tools/build-case-pages.mjs
```

(The pages render their content from `data.js` in the browser. The script only
writes the per-URL titles and share tags.)

After **changing any file in `css/` or `js/`**, refresh the version stamps:

```bash
node tools/stamp-assets.mjs
```

Every page loads its CSS and JS as `style.css?v=<hash>`. GitHub Pages lets
browsers cache files for 10 minutes, so without the stamp a returning visitor
can get new HTML with an old stylesheet and see a broken layout. Quick edits to
`js/data.js` on GitHub without re-stamping are fine: at worst visitors see the
old text for up to 10 minutes.

## Photos, headshot, résumé

- **Gallery:** upload to `gallery/media/`. Start a filename with a project slug (`haven-gateway-01.jpg`) to also show it on that project's page. See `gallery/media/README.md`. The Gallery link is hidden from the top bar and Menu until you set `showGallery: true` in `js/config.js`.
- **Headshot:** `assets/img/headshot.jpg`. Until then, a contour monogram stands in.
- **Résumés:** listed under `downloads` in `js/config.js` (file path, title, note, date). Drop each PDF at its path in `assets/resumes/`. A file that isn't there stays hidden; once one exists, the Résumé section, its top-bar link, the About button and the menu entries appear.

## Custom domain

1. Add a `CNAME` file at the repo root containing just the domain (e.g. `samkammerman.com`).
2. Point DNS at GitHub Pages (Settings → Pages shows the records).
3. Make the `og:image` tags absolute (`https://yourdomain/assets/og.png`) so link previews show the image everywhere.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. (Opening `index.html` as a file works too, but
the gallery and résumé checks need a server.)

## Structure

```
index.html            Home: hero, about, work, now, contact
gallery.html          Gallery
404.html              Not-found page
work/<slug>/          Case study pages (generated shells)
css/style.css         Everything visual
js/config.js          Email, LinkedIn, background, gallery switch
js/i18n.js            Interface strings (EN / JA / KO)
js/data.js            Projects, Now, sports
js/plans.js           Plan drawings
js/app.js             Language, command menu, toasts, tone, clocks
js/topo.js            WebGL terrain
js/home.js            Homepage behavior
js/case.js            Case study rendering
js/media.js           Media listing + lightbox
js/gallery.js         Gallery page
assets/               Favicon, share image, headshot, résumé
gallery/media/        Your photos and videos
tools/                Page-shell generator
```
