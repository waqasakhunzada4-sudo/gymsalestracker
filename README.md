# Gym Sales Tracker (GST) — Marketing & Download Website

Official marketing, app preview, and Android APK distribution website for **Gym Sales Tracker (GST)**.

- **Planned Domain:** `https://gymsalestracker.com` *(not yet purchased/connected)*
- **Official WhatsApp:** `+92 316 0492045` (`03160492045`) — `https://wa.me/923160492045`
- **Official Email:** `gymsalestracker@gmail.com`

---

## Project Structure

- `src/data/siteConfig.ts` — Brand info, pricing, APK metadata configuration, and genuine screenshot paths.
- `src/components/` — `Navbar.tsx`, `Footer.tsx`, `PhoneFrame.tsx`, `LightboxModal.tsx`.
- `src/pages/` — `HomePage.tsx`, `FeaturesPage.tsx`, `HowItWorksPage.tsx`, `AppPreviewPage.tsx`, `DownloadPage.tsx`, `PricingPage.tsx`, `ContactPage.tsx`, `FaqPage.tsx`.
- `public/assets/gst/` — Genuine product screenshots & GST logo organized cleanly:
  - `gst-logo.jpg` (Official GST logo & favicon)
  - `white-sign-up.jpeg` (White Theme — Owner Sign Up)
  - `white-dashboard.jpeg` (White Theme — Main Dashboard)
  - `white-members.jpeg` (White Theme — Members Screen)
  - `dark-dashboard.jpeg` (Black & White Theme — Dashboard)
  - `dark-members.jpeg` (Black & White Theme — Members Screen)
- `public/downloads/` — Target folder for the signed Android Release APK (`gym-sales-tracker.apk`).
- `public/.htaccess` — Apache SPA route fallback & `.apk` MIME type (`application/vnd.android.package-archive`).

---

## Local Development & Build

```bash
npm install
npm run dev      # Starts Vite dev server on port 3000
npm run lint     # TypeScript check
npm run build    # Outputs production static bundle into dist/
```

---

## Adding / Updating the Android APK

Currently, no `.apk` binary was included in the workspace, so `/download` honestly displays **"Download temporarily unavailable"** until your signed Release APK is added.

To publish or update the APK:

1. Build a **signed Release APK** (do not publish an unsigned Debug APK for public release).
2. Rename/copy the APK to:
   ```text
   public/downloads/gym-sales-tracker.apk
   ```
3. Update the verified metadata in `src/data/siteConfig.ts`:
   ```ts
   export const APK_CONFIG = {
     appName: 'Gym Sales Tracker (GST)',
     localDownloadPath: '/downloads/gym-sales-tracker.apk',
     intendedProductionUrl: 'https://gymsalestracker.com/downloads/gym-sales-tracker.apk',
     intendedFilename: 'gym-sales-tracker.apk',
     verifiedVersion: '1.0.0',         // Replace with your verified versionName
     verifiedFileSize: null,           // Auto-detected via HTTP HEAD, or set string
     verifiedAndroidMin: 'Android 7.0+', // Replace with verified minSdkVersion
   };
   ```
4. Rebuild (`npm run build`) and redeploy `dist/`. The Download page automatically verifies `/downloads/gym-sales-tracker.apk` and activates the direct download button.

---

## GitHub Upload Instructions

```bash
git init
git add .
git commit -m "Initial production website for Gym Sales Tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/gym-sales-tracker-web.git
git push -u origin main
```

---

## Hostinger Deployment Instructions

1. Run `npm run build` locally (or via CI) to generate the `dist/` folder.
2. Log in to **Hostinger hPanel** → **Websites** → **Manage** → **File Manager**.
3. Open `public_html/` and upload the **contents** of `dist/` (including `.htaccess`, `index.html`, `assets/`, and `downloads/`).
4. Ensure `public_html/downloads/gym-sales-tracker.apk` is uploaded so `https://gymsalestracker.com/downloads/gym-sales-tracker.apk` downloads directly.

---

## Custom Domain (`gymsalestracker.com`) & HTTPS Setup

1. Register `gymsalestracker.com` in Hostinger (or your registrar and point nameservers to Hostinger).
2. In Hostinger hPanel → **Domains**, connect `gymsalestracker.com` to your hosting plan.
3. Open **Security** → **SSL** and install/enable the free Let's Encrypt SSL certificate, then toggle **Force HTTPS**.
4. Test `https://gymsalestracker.com`, `https://gymsalestracker.com/download`, and `https://gymsalestracker.com/downloads/gym-sales-tracker.apk`.

---

## Remaining Owner Tasks

- [ ] Upload your signed Release `.apk` to `public/downloads/gym-sales-tracker.apk` and fill `verifiedVersion` / `verifiedAndroidMin` in `src/data/siteConfig.ts`.
- [ ] Purchase and connect `gymsalestracker.com` on Hostinger with HTTPS enabled.
- [ ] (Optional) Connect a backend form endpoint or SMTP service if you want the Contact form to send emails server-side instead of opening the visitor's email/WhatsApp app.
- [ ] (Optional) Add approved public bank/payment details on the Pricing page if you wish to display them publicly instead of sharing them via WhatsApp/email.
