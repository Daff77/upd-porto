# Daffa Danendra Fairuzza · Developer Portfolio

<a href="https://daffa-portfolio.cloudvea.site/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/portfolio-dark.png">
    <img src="docs/portfolio-light.png" alt="Daffa Danendra Fairuzza’s portfolio homepage with project links and a downloadable CV" width="100%">
  </picture>
</a>

Personal portfolio of an Information Systems student at UIN Sunan Ampel Surabaya, with projects in full-stack development, backend systems, and applied machine learning.

[Visit the portfolio](https://daffa-portfolio.cloudvea.site/) · [Browse projects](https://daffa-portfolio.cloudvea.site/projects) · [Read engineering notes](https://daffa-portfolio.cloudvea.site/writing)

Built with React, TypeScript, Vite, and Tailwind CSS.

## Run locally

Use Node.js 22 or later and run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), or use the URL printed by Vite. The site runs without environment variables. To enable the optional contact form, copy [`.env.example`](.env.example) to `.env.local` and set `VITE_WEB3FORMS_ACCESS_KEY`.

## Edit the portfolio

| To update | Edit |
| --- | --- |
| Bio, contact links, CV path, and last updated date | [`content/profile.ts`](content/profile.ts) |
| Experience, education, and achievements | [`content/experience.ts`](content/experience.ts) |
| Technologies and skills | [`content/skills.ts`](content/skills.ts) |
| Projects, case studies, and galleries | [`content/projects.ts`](content/projects.ts) |
| Engineering notes | [`content/notes.ts`](content/notes.ts) |

Add project screenshots or experiment outputs to [`assets/previews/`](assets/previews/) and import them into the project's `media` array with descriptive alt text. The project page displays a single image at its original aspect ratio and opens the full-size file on click. Multiple images appear in a gallery. Featured projects can link to screenshot tours in [`public/tours/`](public/tours/).

Keep the downloadable CV in [`public/`](public/). Check that the replacement PDF has no private contact details before publishing. Files in `public/` are copied directly to the deployed site.

## Build and deploy

```sh
npx tsc --noEmit
npm run build
npm run preview
```

Deploy the generated `dist/` directory. [`scripts/route-meta.mjs`](scripts/route-meta.mjs) creates route-specific HTML metadata, `sitemap.xml`, and `robots.txt`. Configure the host to serve existing files and route directories before applying any fallback to `index.html`. If the domain changes, update the site URLs in [`index.html`](index.html).

## Credits and license

- Adapted from a developer portfolio template by [Anand Krishna](https://instagram.com/krishhnahere).
- Design inspiration from [Subtle Folio by Nur Praditya](https://dribbble.com/shots/22110108-Subtle-Folio-Portfolio-Framer-Template).
- Licensed under the [MIT License](LICENSE).
