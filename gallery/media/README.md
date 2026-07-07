# Gallery media

Drop images and videos into this folder and they will appear automatically
on the site's Gallery page.

**Supported formats:** jpg, jpeg, png, webp, gif, avif, mp4, webm, mov, m4v

## How to upload

1. Open https://github.com/Yongil-Ryuichi/Website-Test/upload/main/gallery/media
   (or click the **Upload media** button on the Gallery page itself).
2. Drag your photos/videos in.
3. Commit the changes.

That's it — the Gallery page lists this folder's contents automatically via
the GitHub API. If the repository is ever made private, add each filename to
`gallery/manifest.json` instead, e.g.:

```json
["pelican-hill-18th.jpg", "haven-gateway-walkthrough.mp4"]
```
