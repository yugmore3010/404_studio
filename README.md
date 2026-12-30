# 404 Studio — Portfolio & Studio Website

Digital engineering and creative studio portfolio built with React 18, Vite, TypeScript, Tailwind CSS v4, React Router, Framer Motion, and Lucide icons. All design tokens, typography, ruled box grid rules, and motion specs are documented in [src/DESIGN.md](src/DESIGN.md).

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the Vite development server
npm run dev

# 3. Type-check and create a production build
npm run build

# 4. Preview the production bundle locally
npm run preview
```

> **Note:** On Windows PowerShell if `npm.ps1` is restricted by execution policy, invoke `npm.cmd` and `npx.cmd` instead.
> The `/styleguide` route is enabled only in `dev` (`import.meta.env.DEV`) and automatically omitted from production builds.

---

## Wordmark Font Setup (Garet)

The `"404 Studio"` wordmark uses `font-brand`, currently configured with `Unbounded` Bold as a fallback. To enable Garet:
1. Drop `Garet-Bold.woff2` and/or `Garet-Heavy.woff2` into `public/fonts/`.
2. Uncomment the `@font-face` rules at the top of `src/styles/globals.css`.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the Vercel dashboard:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add the environment variable `VITE_WEB3FORMS_ACCESS_KEY` in **Vercel → Project Settings → Environment Variables** (see `.env.example`) so the contact form submits live inquiries.
4. [vercel.json](vercel.json) is already configured with an SPA rewrite (`/(.*) -> /index.html`) so client-side routes (`/work`, `/work/:slug`, `/team`, `/studio`, `/contact`) work on direct navigation and refresh.

---

## Customizing Content (`src/data/content.ts`)

All brand copy, projects, team members, contact details, and navigation live in **`src/data/content.ts`**.

### 1. Updating Brand Details
1. Open `src/data/content.ts` and update `AGENCY_NAME` and `SITE_CONTENT.brand` (`email`, `whatsapp`, `whatsappHref`, `location`, `coordinates`, `description`).
2. Update static `<title>` and Open Graph tags in `index.html`, plus URLs in `public/sitemap.xml`.

### 2. Adding a Project
1. Add a new local SVG or image file in `public/images/projects/`.
2. Append a new `ProjectPlaceholder` object to `SITE_CONTENT.projects` in `src/data/content.ts` with a unique `slug`, `index`, `category` (`"web" | "design" | "brand" | "dev"`), `year`, `team`, `summary`, `metrics`, `stack`, `heroImage`, `story` (`challenge`, `approach`, `result`), and `gallery`.
3. Add the new `/work/<slug>` entry to `public/sitemap.xml`.

### 3. Adding or Editing a Team Member
1. Edit or append a `TeamMemberPlaceholder` object in `SITE_CONTENT.team` in `src/data/content.ts` (`id`, `slug`, `index`, `name`, `role`, `focus`, `bio`, `skills`, `selectedProjectSlugs`, `initials`, `portraitSeed`, `socials`).
2. Reference that member's `name` inside `team` on any project in `SITE_CONTENT.projects` to automatically populate the **"Who Made What"** contribution matrix on `/team`.

### 4. Connecting the Contact Form (Web3Forms)
[src/pages/ContactPage.tsx](src/pages/ContactPage.tsx) submits inquiries to `https://api.web3forms.com/submit` using `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`:
1. Generate a free access key at `https://web3forms.com/` for `team5.studio404@gmail.com`.
2. Copy `.env.example` to `.env.local` and set `VITE_WEB3FORMS_ACCESS_KEY=<your-key>` for local testing.
3. Add `VITE_WEB3FORMS_ACCESS_KEY` in Vercel Environment Variables and redeploy.
