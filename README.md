# Chhem Bunheng · Developer Portfolio

Personal portfolio and web résumé for Chhem Bunheng, a backend developer and team lead based in Phnom Penh, Cambodia. It brings together my projects, professional experience, and technical skills.

[Chhem Bunheng · Backend Developer in Cambodia](https://chhembunheng.vercel.app/) · [GitHub](https://github.com/chhembunheng) · [Telegram @chhem_bunheng](https://t.me/chhem_bunheng)

## Local development

Install dependencies and start the Vite development server from the project directory.

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production build generates accessible, prerendered HTML and a sitemap for every public route. The Vercel configuration serves both the main portfolio pages and the individual project case studies at their canonical URLs.

## Updating the site

The site uses Vue 3, Vue Router, and Vite. Profile details, projects, experience, and résumé content are shared in [`src/data/portfolio.js`](src/data/portfolio.js).

## Search engine optimization

The portfolio includes page-specific search and social metadata, linked website and personal-profile JSON-LD, canonical URLs, and case-study breadcrumbs. Run `
pm test` to build and verify the generated HTML, metadata, structured data, sitemap, and project links.

Public case studies:

- [University management systems](https://chhembunheng.vercel.app/work/university-management-system)
- [Spring Boot Account Service API](https://chhembunheng.vercel.app/work/account-service)
- [PHP Server Tools for Ubuntu and WSL](https://chhembunheng.vercel.app/work/php-server-tools)

After publishing a substantial update, check the production URL and sitemap in Google Search Console.
