# Computer Crew Website

## File Structure
```
computercrew/
├── build.js              ← ALL site content lives here
├── functions/
│   └── api/
│       └── contact.js    ← Contact form email handler (don't edit)
├── package.json
└── README.md
```

---

## How to edit the site

Open `build.js` in any text editor (Notepad, VS Code etc).
Everything is in clearly labelled SECTIONS at the top of the file.

### Change phone number / email / hours
→ Find **SECTION 1 — SITE SETTINGS** (line ~10)

### Change pricing
→ Find **SECTION 2 — PRICING** (line ~25)
Change the rate values — it updates everywhere on the site automatically.

### Add live chat (Tawk.to — free forever)
→ Find **SECTION 3 — LIVE CHAT** (line ~35)
1. Go to **tawk.to** and create a free account
2. Add your website (computercrew.com.au)
3. Admin → Property Settings → copy the **Property ID**
4. Replace `YOUR_PROPERTY_ID_HERE` with your actual ID
5. Save build.js → run `node build.js` → redeploy

### Add a new western suburb
→ Find **SECTION 4 — WESTERN SUBURBS** (line ~50)
Add a new line: `{ n: 'Suburb Name', p: '3000' },`

### Add a new northern suburb
→ Find **SECTION 5 — NORTHERN SUBURBS** (line ~130)
Add a new line: `{ n: 'Suburb Name', p: '3000' },`

### Edit a service description or bullet points
→ Find **SECTION 6 — SERVICES** (line ~220)
Each service has a `d:` (description) and `i:` (bullet points list).

---

## Deploy to Cloudflare Pages

**Cloudflare Pages settings:**
- Build command: `node build.js`
- Build output directory: `public`
- Node.js version: `18`

**After uploading to GitHub:**
Cloudflare automatically runs `node build.js` and serves the `public/` folder.
The `public/` folder is in `.gitignore` — Cloudflare builds it fresh every deploy.

---

## Set up contact form emails (Resend — free)

1. Go to **resend.com** → sign up free (3,000 emails/month free)
2. Go to **API Keys** → Create API Key → copy it
3. In **Cloudflare Pages** → your project → **Settings** → **Environment Variables**
4. Add: `RESEND_API_KEY` = `re_xxxxxxxxxxxxxxxxxxxx`
5. Also add your domain in Resend → **Domains** → Add `computercrew.com.au`
6. Redeploy — contact forms now email to support@computercrew.com.au

---

## After any edit to build.js

1. Save `build.js`
2. Open GitHub Desktop → commit → push
3. Cloudflare Pages automatically rebuilds and deploys (takes ~1 min)
