# MyNotes

[![Cloudflare deployment](https://github.com/bahruzmammaddev/MyNotes-App/actions/workflows/cloudflare.yml/badge.svg?branch=main)](https://github.com/bahruzmammaddev/MyNotes-App/actions/workflows/cloudflare.yml)

MyNotes is a simple online notes application built with React, Hono, Cloudflare Workers, and Cloudflare D1. Create an account to write, organize, update, and remove your personal notes from a browser.

The production site is available at [myappfornotes.pages.dev](https://myappfornotes.pages.dev). The source code is hosted in the [MyNotes-App GitHub repository](https://github.com/bahruzmammaddev/MyNotes-App). Its API is served securely at the same origin under `/api` and forwards to the `mynotes-api` Worker.

## Screenshots

<p align="center">
  <img src="docs/screenshots/demo1.png" alt="MyNotes sign-in page" width="49%" />
  <img src="docs/screenshots/demo2.png" alt="MyNotes registration page" width="49%" />
</p>

<p align="center">
  <img src="docs/screenshots/demo3.png" alt="MyNotes notes page" width="49%" />
  <img src="docs/screenshots/demo4.png" alt="MyNotes profile page" width="49%" />
</p>

## Features

MyNotes supports account registration and sign-in, profile editing, and private, account-associated notes. Notes can be created, updated, deleted, categorized, pinned, and archived. The application uses JWT authentication, Cloudflare D1 for persistent storage, and Cloudflare rate limiting for API requests.

## Technology

The frontend uses React 19, React Router, Vite, Tailwind CSS, React Hook Form, and Zod. Vitest, Testing Library, and ESLint provide frontend testing and quality checks.

The backend uses Hono, Cloudflare Workers, Cloudflare D1, Jose, bcryptjs, and Wrangler. Cloudflare Pages Functions forward same-origin `/api/*` requests to the Worker through a Service Binding.

## Repository structure

The `frontend/src/pages` directory contains the application pages, including the public landing page. The `frontend/src/components` directory contains UI components, and `frontend/src/api` contains the API client. Public SEO files are in `frontend/public`; the Pages Function and its Wrangler configuration are in `frontend/functions` and `frontend/wrangler.jsonc`.

The `backend/controllers`, `backend/models`, and `backend/routes` directories contain API behavior, database operations, and route definitions. The D1 migration is in `backend/migrations`. Screenshots for this document are in `docs/screenshots`.

## Requirements

Use Node.js 20 or newer and npm. Cloudflare deployment requires a Cloudflare account and an authenticated Wrangler CLI. Run `npx wrangler login` once before deploying.

## Clone the repository

```bash
git clone https://github.com/bahruzmammaddev/MyNotes-App.git
cd MyNotes-App
```

## Run locally

Install and start the frontend from its directory:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server runs at `http://localhost:5173`. In another terminal, install and start the Worker:

```bash
cd backend
npm install
npm run dev
```

The local frontend API base defaults to `http://localhost:8787/api`. You can override it with `VITE_API_URL` in `frontend/.env.local`. The backend's local `JWT_SECRET` belongs in `backend/.dev.vars`; do not commit real secrets.

## Cloudflare resources

The production Pages project is named `myappfornotes` and serves `https://myappfornotes.pages.dev`. The Worker is named `mynotes-api` and uses the D1 database named `mynotes-db`, whose schema contains the `users` and `notes` tables. Pages routes API requests to the Worker through a Service Binding.

The `JWT_SECRET` is a Cloudflare Worker secret. Set it before deploying the Worker:

```bash
cd backend
npx wrangler secret put JWT_SECRET
```

The Worker configuration sets `CLIENT_URL` to the Pages site, defines the D1 binding, and configures a limit of 300 requests per minute per client IP. The Pages Function uses the Worker Service Binding, so the browser does not need to call the standalone `workers.dev` hostname.

Apply the database migration to the remote D1 database with:

```bash
cd backend
npx wrangler d1 migrations apply mynotes-db --remote
```

## Search engine optimization

The public home page contains descriptive page content and semantic headings. The HTML includes a page title, meta description, canonical URL, Open Graph metadata, Twitter metadata, and `WebApplication` structured data. `frontend/public/robots.txt` allows crawling of the public landing page while excluding the API and account-only routes. `frontend/public/sitemap.xml` lists the canonical home page at `https://myappfornotes.pages.dev/`.

To connect Google Search Console, create a URL-prefix property for `https://myappfornotes.pages.dev/`, choose HTML-tag verification, and copy the verification value. Provide it as `VITE_GOOGLE_SITE_VERIFICATION` during the production build. The Vite build adds the verification meta tag only when this value is present. After verification, submit `https://myappfornotes.pages.dev/sitemap.xml` in Search Console.

Technical SEO makes the site easier to crawl and understand, but it cannot guarantee a particular Google position. Ranking depends on relevance, competition, authority, content quality, and time for indexing.

## Cloudflare Web Analytics

The frontend supports the Cloudflare Web Analytics beacon. In the Cloudflare dashboard, open Web Analytics, add `myappfornotes.pages.dev`, and copy the site token from the generated snippet. Set that token as `VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN` at build time. The beacon is omitted when the variable is empty, so no fake token or unwanted tracking request is shipped.

A production build with both optional SEO integrations can be created as follows:

```bash
cd frontend
VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN=<cloudflare-site-token> \
VITE_GOOGLE_SITE_VERIFICATION=<google-verification-value> \
npm run build
npx wrangler pages deploy dist --project-name myappfornotes --branch main
```

Replace both placeholders with the values from the corresponding dashboards. Web Analytics is privacy-focused and does not use cookies. Its beacon token is public site configuration, not an API secret.

## API routes

Authentication routes are `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, and `GET /api/auth/me`. Logout and the current-user endpoint require a bearer token where applicable.

Profile routes are `GET /api/profile` and `PUT /api/profile`. Both require authentication.

Notes routes are `GET /api/notes`, `GET /api/notes/:id`, `POST /api/notes`, `PUT /api/notes/:id`, `PATCH /api/notes/:id`, and `DELETE /api/notes/:id`. All note routes require `Authorization: Bearer <token>`.

The health endpoint is `GET /api/health`. The API information endpoint is `GET /api`.

## Development commands

Run frontend development, tests, lint, and production build from `frontend`:

```bash
npm run dev
npm run test:run
npm run lint
npm run build
```

Run the Worker locally, deploy it, or execute its API test script from `backend`:

```bash
npm run dev
npm run deploy
npm run test:api
```

The API test script targets `http://localhost:8787` by default. Do not point it at production unless you have reviewed its data-cleanup behavior.

## GitHub Actions deployments

The workflow at `.github/workflows/cloudflare.yml` runs tests, lint, frontend build, and a Worker dry run for pull requests and pushes to `main`. A push to `main` then applies pending D1 migrations, deploys `mynotes-api`, builds the frontend, and deploys `myappfornotes.pages.dev` in that order.

Before the first automatic deployment, open the repository's Settings, then Secrets and variables, then Actions, and add `CLOUDFLARE_API_TOKEN` as a repository secret. The account identifier is stored in the `CLOUDFLARE_ACCOUNT_ID` repository variable.

The API token needs Account Settings read access, Workers Scripts edit access, D1 edit access, and Cloudflare Pages edit access for this account. Keep the existing `JWT_SECRET` configured as a Cloudflare Worker secret; the workflow deliberately does not copy it into GitHub.

To enable the optional integrations during each production build, add `CLOUDFLARE_WEB_ANALYTICS_TOKEN` and `GOOGLE_SITE_VERIFICATION` as repository secrets too. Without these optional values, the site still builds and deploys; analytics collection and Search Console verification remain inactive.

## Deployment

Deploy the Worker after authenticating Wrangler and applying the D1 migration:

```bash
cd backend
npm run deploy
```

Build and deploy the Pages site from `frontend`:

```bash
cd frontend
npm run build
npx wrangler pages deploy dist --project-name myappfornotes --branch main
```

The Pages configuration includes the Service Binding to `mynotes-api`. Production frontend requests use the same-origin `/api` path, so `VITE_API_URL` does not need a production value.

## Roadmap and MVP gaps

Planned product work is tracked in GitHub Issues. Feature proposals cover [search and filtering](https://github.com/bahruzmammaddev/MyNotes-App/issues/1), a [Pomodoro focus timer](https://github.com/bahruzmammaddev/MyNotes-App/issues/2), a [book library](https://github.com/bahruzmammaddev/MyNotes-App/issues/3), an [activity timeline](https://github.com/bahruzmammaddev/MyNotes-App/issues/4), [daily streaks](https://github.com/bahruzmammaddev/MyNotes-App/issues/5), an [Expo iOS and Android app](https://github.com/bahruzmammaddev/MyNotes-App/issues/6), [community sharing](https://github.com/bahruzmammaddev/MyNotes-App/issues/7), an [accessible UI refresh](https://github.com/bahruzmammaddev/MyNotes-App/issues/26), and a [Turborepo evaluation](https://github.com/bahruzmammaddev/MyNotes-App/issues/27).

The code review identified MVP gaps around [backend API test coverage](https://github.com/bahruzmammaddev/MyNotes-App/issues/8), [password recovery](https://github.com/bahruzmammaddev/MyNotes-App/issues/9), [session and remember-me controls](https://github.com/bahruzmammaddev/MyNotes-App/issues/10), [Google sign-in](https://github.com/bahruzmammaddev/MyNotes-App/issues/11), [note category, pin, and archive controls](https://github.com/bahruzmammaddev/MyNotes-App/issues/12), [note-load errors and retry](https://github.com/bahruzmammaddev/MyNotes-App/issues/13), [delete confirmation](https://github.com/bahruzmammaddev/MyNotes-App/issues/14), [account deletion and data export](https://github.com/bahruzmammaddev/MyNotes-App/issues/15), [API validation and ownership constraints](https://github.com/bahruzmammaddev/MyNotes-App/issues/16), [unsaved note protection](https://github.com/bahruzmammaddev/MyNotes-App/issues/17), [avatar URL validation](https://github.com/bahruzmammaddev/MyNotes-App/issues/18), [email verification](https://github.com/bahruzmammaddev/MyNotes-App/issues/19), [R2 profile-avatar storage](https://github.com/bahruzmammaddev/MyNotes-App/issues/20), a [rich-text note editor](https://github.com/bahruzmammaddev/MyNotes-App/issues/21), [mobile web usability](https://github.com/bahruzmammaddev/MyNotes-App/issues/22), [tags and notebooks](https://github.com/bahruzmammaddev/MyNotes-App/issues/23), [trash and restore](https://github.com/bahruzmammaddev/MyNotes-App/issues/24), and [private note attachments](https://github.com/bahruzmammaddev/MyNotes-App/issues/25).

## License

This project is distributed under the ISC license.
