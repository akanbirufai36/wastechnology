# Wastechnology website

## Development

Install dependencies and build the static site:

```bash
npm install
npm run build
```

Eleventy writes the production-ready HTML site to `_site/`. Vercel is configured to build with `npm run build` and publish that directory.

## Shared site components

- Edit `_includes/components/header.njk` to change the site-wide header/navigation.
- Edit `_includes/components/footer.njk` to change the site-wide footer.
- Edit `_includes/layouts/base.njk` for shared document metadata and page structure.
- Edit the matching file in `templates/` for page-specific content and SEO metadata.

The templates retain the existing public HTML routes (for example, `/about.html` and `/store.html`). The generated `_site/` directory is build output and should not be committed.
