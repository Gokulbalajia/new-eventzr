# Eventz R

Eventz R is a subsidiary company of KGK online.

This repository contains the **static HTML / CSS / JavaScript frontend** for Eventz R, configured for deployment on **Vercel**.

---

## Project Structure

> **Important (Nested Repository Notice):**
> If your local workspace folder is `E:\eventz_r`, the actual Git repository is the inner `eventz_r/` folder (`E:\eventz_r\eventz_r`), pushed to `https://github.com/Gokulbalajia/new-eventzr.git`.
>
> - Push to GitHub from `eventz_r/` (do **not** commit the outer `__MACOSX/` folder).
> - If you import the outer folder into Vercel instead, set **Root Directory** to `eventz_r` in Vercel Project Settings.

```text
eventz_r/
├── index.html              # Production entry point served at / on Vercel
├── index-1.html            # Original homepage filename (referenced by nav links)
├── about.html              # About page
├── service.html            # Services page
├── gallery.html            # Gallery page
├── contact.html            # Contact page (uses assets/js/config.js + contact.js)
├── faq.html                # FAQ page
├── 404.html                # Automatic Vercel 404 page (uses <base href="/">)
├── 404-error.html          # Linked 404 page
├── eventz_r.png            # Site icon / logo
├── assets/
│   ├── css/                # Stylesheets
│   ├── fonts/              # Icon and UI fonts
│   ├── images/             # Site images
│   └── js/
│       ├── config.js       # Runtime API / contact form endpoint config
│       ├── contact.js      # Contact form submission handler
│       └── ...             # Theme & vendor scripts
├── vercel.json             # Vercel headers & caching config
├── .vercelignore           # Files excluded from Vercel deployments
├── .gitignore              # Files excluded from Git
├── .env.example            # Environment variable reference template
└── README.md
```

---

## Backend & Vercel Serverless Compatibility

**Current status:** This repository contains **no backend code** (no Python, FastAPI, Node.js API, or database). It is a pure static frontend.

### What was fixed for deployment
- `contact.html` previously submitted to a leftover third-party theme endpoint (`https://jthemes.net/themes/html/harmony-event/contact.php`) and lacked input `name` attributes.
- It now uses `assets/js/config.js` and `assets/js/contact.js` with proper `name` attributes (`name`, `email`, `country`, `phone`, `message`), zero hardcoded `localhost` URLs, and safe inline status feedback when no backend endpoint is configured.

### If you add a backend later

| Workload | Vercel Python / FastAPI Serverless? | Recommendation |
| --- | --- | --- |
| Stateless contact form email API (Resend / SendGrid / SMTP) | **Supported** | Add `api/index.py` (FastAPI `app`) + `requirements.txt` and deploy with Vercel. Keep `API_BASE_URL` empty in `assets/js/config.js` to call same-origin `/api/contact`. |
| Stateless JSON endpoints / webhooks | **Supported** | Same as above; store secrets in Vercel Environment Variables. |
| SQLite / local disk file storage or user uploads | **Incompatible** (ephemeral/read-only filesystem) | Use managed Postgres (e.g., Neon/Supabase) + object storage (e.g., S3/R2/Vercel Blob), or host the backend separately. |
| WebSockets, long-running background workers, or scheduled daemons | **Incompatible** (short serverless timeouts, no persistent sockets) | Host the backend on a persistent container platform (Render, Railway, or Fly.io) and set `API_BASE_URL` in `assets/js/config.js` to that HTTPS URL. |

#### Separate backend hosting example (Render / Docker)
If you later add an incompatible FastAPI service in a separate `backend/` folder:

```yaml
# render.yaml (example for a future persistent FastAPI backend)
services:
  - type: web
    name: eventzr-api
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: ALLOWED_ORIGINS
        value: https://your-project.vercel.app
```

Then set `API_BASE_URL` in `assets/js/config.js` to your deployed backend URL (e.g., `https://eventzr-api.onrender.com`), with no trailing slash.

---

## Environment Variables & Security

See `.env.example` for all documented variables:

- `SITE_URL` — Production frontend URL (never `localhost`).
- `API_BASE_URL` — Optional deployed backend URL. Leave empty to use same-origin `/api/*` routes.
- `CONTACT_ENDPOINT` — Optional form service endpoint (Formspree, Web3Forms, or your API URL).
- `GOOGLE_MAPS_API_KEY` — Google Maps JavaScript API key.

> **Important (Static HTML Note):**
> Browsers cannot read `.env` files at runtime on a pure static site.
> - Configure `CONTACT_ENDPOINT` or `API_BASE_URL` in `assets/js/config.js` for the static frontend.
> - For future server-side secrets (SMTP keys, database URLs), add them in **Vercel Project Settings -> Environment Variables**.
> - **Google Maps API Key Warning:** The HTML pages currently contain a hardcoded template Google Maps key (`AIzaSy...`). Replace it with your own key in Google Cloud Console and **restrict it by HTTP referrer** to your Vercel/custom domain (e.g., `https://your-project.vercel.app/*`).

---

## Local Development

No build step is required. Preview locally from inside `eventz_r/`:

Using Python:
```bash
python -m http.server 8000
```

Or using Node.js:
```bash
npx serve .
```

Then open `http://localhost:8000` (local testing only — no `localhost` URL is hardcoded in the app).

---

## Upload / Push to GitHub

Run these commands inside the `eventz_r/` directory (the repository root):

```bash
# 1. Check status (confirm .env, node_modules, __MACOSX are NOT staged)
git status

# 2. If creating a brand-new repo instead of using the existing origin:
# git init
# git remote add origin https://github.com/<your-username>/<your-repo>.git

# 3. Stage and commit deployment files and site updates
git add .
git commit -m "Configure site for Vercel deployment"

# 4. Push to GitHub
git branch -M main
git push -u origin main
```

---

## Deploy to Vercel

### Option 1: Vercel Dashboard (Recommended)
1. Go to [https://vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import the **new-eventzr** repository (`Gokulbalajia/new-eventzr`).
3. Configure project settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./` (leave as root if pushed from `eventz_r/`; set to `eventz_r` if the repo contains the outer folder)
   - **Build Command:** *(leave empty)*
   - **Output Directory:** `.`
4. *(Optional)* Add environment variables under **Environment Variables** if you connect a backend or build step later.
5. Click **Deploy**.

### Option 2: Vercel CLI
Run from inside `eventz_r/`:

```bash
npm install -g vercel
vercel login
vercel           # Preview deployment
vercel --prod    # Production deployment
```

---

## Post-Deployment Checklist

- [ ] Homepage loads at `https://<your-project>.vercel.app/` (serves `index.html`).
- [ ] All navigation links work (`about.html`, `service.html`, `gallery.html`, `contact.html`, `faq.html`, `index-1.html`).
- [ ] Unknown URLs (e.g., `/does-not-exist`) render the styled `404.html` page with HTTP 404 status.
- [ ] Images, CSS, fonts, and JS load over HTTPS with no mixed-content errors.
- [ ] Replace the template Google Maps API key with your own HTTP-referrer-restricted key.
- [ ] Connect `CONTACT_ENDPOINT` or `API_BASE_URL` in `assets/js/config.js` when ready to receive contact form submissions.
- [ ] Confirm `.env` and `__MACOSX/` are absent from GitHub and Vercel deployments.
