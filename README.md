# ecolive interiors

A luxury interior design website built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, React Three Fiber, and shadcn-style UI primitives.

## Run locally

```bash
npm install
npm run dev
```

## Build for GitHub Pages

```bash
npm install
npm run build
```

The static GitHub Pages-ready site is generated in the `out` folder. Upload the contents of `out` to GitHub Pages, or deploy it through a GitHub Actions workflow.

If your site is hosted under a repository path such as `https://username.github.io/repo-name/`, set `basePath` and `assetPrefix` in `next.config.ts` to `/repo-name` before building.
