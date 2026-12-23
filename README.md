# Chhem Bunheng · Developer Portfolio

Personal portfolio and web résumé for Chhem Bunheng, a backend developer and team lead based in Phnom Penh, Cambodia. It brings together my projects, professional experience, and technical skills.

[Website](https://henggdeveloper.me/) · [GitHub](https://github.com/chhembunheng) · [Telegram @chhem_bunheng](https://t.me/chhem_bunheng)

## Local development

Install dependencies and start the Vite development server from the project directory.

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm build
pnpm preview
```

The production build is written to `dist/`. For static hosting, serve `index.html` for routes such as `/resume` and `/experience` so direct page links work.

## Updating the site

The site uses Vue 3, Vue Router, and Vite. Profile details, projects, experience, and résumé content are shared in [`src/data/portfolio.js`](src/data/portfolio.js).
