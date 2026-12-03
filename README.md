# Diggitale — Premium Next.js Agency Site

Next.js App Router agency landing page for **Diggitale**.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm start
```

## Agency Details

- **Name**: Diggitale
- **General inquiries**: Info@digggitale.com
- **Pricing / sales**: Sale@digggitale.com
- **Phone**: +92 307 2793796

## Services

- Web Development
- Mobile App Development
- UI/UX Design
- SEO
- Social Media Marketing
- Meta & Google Ads

## Portfolio System

Portfolio content is data-driven and easy to extend.

Edit `app/data/portfolio.ts`:

- `categories`: list of filter categories (Fitness, E-Commerce, Restaurant, Real Estate, Portfolio, EdTech, Media & Streaming, AI & SaaS, Mobility, Mobile Apps, Gaming)
- `projects`: list of projects; each project has `id`, `title`, `category`, `description`, `image`, optional `url`, optional `video`, optional `ctaLabel`

On the site, clicking a category shows only projects in that category. Add more projects later by appending to `projects`.

## Design

Premium dark UI, responsive layout, sticky glass navbar, mobile menu, hero video background with reduced-motion handling, services grid, category-driven portfolio, contact section, and footer.
