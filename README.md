# NOONCHI Blog

Project blog for the NOONCHI smart-home agent (CSE 406). It is published at https://noonchi-home.github.io/Blog/.

- `site/guide/blog.md` is the only page. It summarizes the noonchi README in Korean and is served as the home page.
- `site/public/blog/` contains the images used on that page.
- `site/public/submission-b/` contains the project paper PDF, which the page links to directly, and its LaTeX source. The source was reconstructed from the final PDF.

## Local preview

Use Node.js 22.

```sh
npm ci
npm run dev
```

## GitHub Pages

Use **Settings → Pages → Build and deployment → Source → GitHub Actions**. The workflow builds changes pushed to `main` and sets the base path from the repository name.
