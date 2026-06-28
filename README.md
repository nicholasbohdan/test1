# Pixel Wedding Invite

A mobile-first, original pixel-art wedding invitation built with vanilla JavaScript and Vite. It is ready for deployment to Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static host.

## Start locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. Add `?edit=1` to preview custom image and music uploads:

```text
http://localhost:5173/?edit=1
```

The browser editor is intended for previews. Uploaded files use temporary browser URLs and are not saved into the project.

## Customize content

Edit `src/config.js` to change:

- Couple names and monogram
- Wedding date, time, venue, map and RSVP links
- Colors
- Scene text and duration
- Image and audio paths

## Replace assets

Copy your own files into:

```text
public/assets/images/
public/assets/audio/
```

Then update paths inside `src/config.js`. Transparent PNG, WebP, GIF and SVG images all work. For crisp pixel art, keep source images small and export with nearest-neighbor scaling.

Recommended character canvas: `64 × 96 px`.
Recommended scene background: `160 × 120 px` or another 4:3 canvas.
Recommended music filename: `public/assets/audio/music.mp3`.

## Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.

The included `vercel.json` enables SPA fallback routing.

## Notes

- Browsers require a user interaction before music can play, so visitors start music using the note button.
- The design is an original implementation inspired by the general pixel-wedding-invitation format, not a copy of any specific artwork.
- Replace sample links before publishing.
