# Sidharrth Sahai — Portfolio

A dark, animated portfolio built with **React (Vite) + Framer Motion**. It's a static site, so it can be hosted for free on Vercel, Netlify, Cloudflare Pages or GitHub Pages.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173 (edits show up instantly)
npm run build     # creates the dist/ folder, which is what gets hosted
```

## Editing your content

**Everything is in one file: [`src/data/profile.json`](src/data/profile.json).** Edit it, save, and the page updates.

| Field | What it controls |
|---|---|
| `name`, `initials`, `role`, `tagline`, `location` | Hero section + nav logo |
| `availability` | The pill with the green dot at the top |
| `email`, `socials` | Contact section + ⌘K menu |
| `resumeUrl` | Résumé button. Put a PDF in `public/` and use `"/resume.pdf"` |
| `formspreeId` | Contact form delivery (see below) |
| `about`, `stats` | About section |
| `projects` | Project cards. `"featured": true` makes a card double-width; leave `link`/`repo` as `""` to hide those buttons |
| `experience` | Timeline, top to bottom |
| `skills` | Scrolling skills rows |

Tips:
- The file must stay valid JSON: put text in double quotes, separate items with commas and don't leave a comma after the last one. If the page breaks after an edit, the terminal running `npm run dev` points to the mistake.
- **Featured projects take 2 of the 3 columns.** For a grid without gaps, make each row's sizes add up to 3.
- Colours are the `--accent-1/2/3` variables at the top of `src/styles.css`.

## Contact form

- **No setup needed:** with `formspreeId` empty, sending the form opens the visitor's email app with the message filled in.
- **Messages straight to your inbox:** create a free form at [formspree.io](https://formspree.io). Copy the ID from its URL (`https://formspree.io/f/abcdwxyz` → `abcdwxyz`) into `formspreeId`.

## Deploy (free) with Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **Add New → Project** and import the repo.
3. Vercel detects Vite, so click **Deploy**. The site goes live at `your-project.vercel.app`.

Each later push to `main` updates the site automatically, so changing your content is just: edit `profile.json` → commit → push.

Netlify and Cloudflare Pages work the same way (build command `npm run build`, output folder `dist`).
