# Gallery media

Drop images and videos into this folder and they show up on the Gallery page
automatically.

**Formats:** jpg, jpeg, png, webp, gif, avif, mp4, webm, mov, m4v

## Tag a photo to a project

Start the filename with a project's slug and the photo also appears on that
project's page, and the gallery gets a filter for it:

| Project | Filename starts with |
| --- | --- |
| Haven Gateway | `haven-gateway-` |
| Hotel Automation Pipeline | `hotel-automation-` |
| The Rincon Mixed-Use Campus | `rincon-` |
| EV Charging Infrastructure Program | `ev-charging-` |
| El Prado Golf Courses | `el-prado-` |
| Hacienda Heights Office Renovation | `hacienda-heights-` |
| Long Island City Entertainment Venue | `lic-venue-` |

Example: `haven-gateway-01.jpg`, `haven-gateway-02-tilt-up.mp4`.
Anything else (say `pelican-hill-18th.jpg`) lands under "Other".

## How to upload

1. Open https://github.com/Yongil-Ryuichi/Website-Test/upload/main/gallery/media
   (or use **Add photos** on the Gallery page).
2. Drag your files in and commit.

The Gallery page lists this folder through the GitHub API. If the repository is
ever made private, list each filename in `gallery/manifest.json` instead:

```json
["haven-gateway-01.jpg", "pelican-hill-18th.jpg"]
```

Tip: keep photos under ~2 MB (export at 2400 px on the long edge) so the page stays fast.
