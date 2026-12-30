# Sahil Junghare: engineering portfolio

The home page uses a cinematic dark layout. The oscilloscope on it (`src/components/Scope.jsx`) draws a generated signal, not recorded data.

A static site built with React, Vite and Tailwind CSS. Icons are the Lucide set, from `react-icons/lu`.

## Run it on your computer

Install Node.js 22.12 or newer, then:

```
npm install
npm run dev
```

In this mode, missing information is shown in dashed "To be added" boxes. The live site hides those boxes. Run `npm run check` for the full list.

## Put it online

1. Create a public GitHub repository named `sahiljunghare1032.github.io`.
2. Upload everything in this folder to its `main` branch, including the hidden `.github` folder.
3. In the repository, open Settings, then Pages, and set Source to **GitHub Actions**.
4. Open the Actions tab and wait for the deploy to finish. If it ran before step 3, run it again.

The site will be at https://sahiljunghare1032.github.io. Every push to `main` updates it. After the first `npm install`, commit `package-lock.json` too, so later builds use the same versions.

## Edit the content

| What | Where |
|---|---|
| Name, email, links, education, About page | `src/data/profile.js` |
| Projects and case studies | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Experience and achievements | `src/data/experience.js` |

**Resume:** put the PDF in `public/documents`, then set `resume` in `profile.js`. The download buttons appear by themselves.

**Project photos:** save them as `.webp` in `public/images`, at most 1400 pixels on the long side. Add the name and caption to the project's `images`, and its width and height to `src/data/imageSizes.js`. Set `cover` to show one on the project card.

**New project:** copy a block in `projects.js` and edit it. Its card, filter, page and sitemap entry are created for you.

**One-page summaries:** each project page has a print button that makes an A4 page for interviews. It uses the same project data.

**Custom domain:** add it in Settings, Pages, then update `siteUrl` in `profile.js`.
