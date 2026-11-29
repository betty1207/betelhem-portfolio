# Betelhem Tsega — Portfolio

React · TypeScript · Vite · Tailwind CSS 4 · React Router

```bash
npm install
npm run dev      # local development
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

- Resume PDF: `public/resume.pdf` (served at `/resume.pdf`, downloaded as `Betelhem-Tsega-Resume.pdf`).
- Routes: `/` and `/:slug` for case studies (`/a3-sky-curtains`, `/smart-maternal-system`, `/innovatex-careers`, `/ai-link-analysis`). `vercel.json` rewrites all paths to `index.html` so deep links work on Vercel.
- Content lives in `src/data/` (projects, technologies + logos, About text); styles in `src/index.css`.
