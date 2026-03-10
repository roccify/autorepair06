# Precision Auto Diagnostics & Repair — Website

Built by **SiteForge** · [www.siteforgeonline.com](https://www.siteforgeonline.com)

---

## Welcome

This is a complete website for **Precision Auto Diagnostics & Repair** in Sacramento, CA.

The site has 5 pages:
- **Home** (`index.html`)
- **Services** (`services.html`)
- **About** (`about.html`)
- **Contact** (`contact.html`)
- **Thank You** (`thank-you.html`) — shows after form submission

---

## 1. Project Structure

```
precision-auto/
├── index.html          ← Homepage
├── services.html       ← Services page
├── about.html          ← About Us page
├── contact.html        ← Contact page
├── thank-you.html      ← After form submission
├── css/
│   └── style.css       ← ALL styles — edit colors here
├── js/
│   └── main.js         ← Menu, animations, accordion
└── images/
    ├── favicon.svg     ← Browser tab icon
    ├── hero01.jpg      ← Homepage hero background
    ├── about01.jpg     ← About section image (left)
    ├── about02.jpg     ← About section image (right)
    ├── service01.jpg   ← Brake Repair card
    ├── service02.jpg   ← Engine Diagnostics card
    ├── service03.jpg   ← Transmission card
    ├── service04.jpg   ← AC & Heating card
    ├── service05.jpg   ← Suspension card
    ├── service06.jpg   ← Oil Change card
    ├── faq01.jpg       ← FAQ section image
    ├── cta01.jpg       ← Dark CTA banner background
    ├── num01.jpg       ← "01 Diagnostic" section
    ├── num02.jpg       ← "02 Inspection" section
    ├── num03.jpg       ← "03 Repair" section
    ├── team01.jpg      ← Team member 1
    ├── team02.jpg      ← Team member 2
    ├── team03.jpg      ← Team member 3
    ├── team04.jpg      ← Team member 4
    ├── footer01.jpg    ← Footer left image
    ├── banner01.jpg    ← Page banner (Services, Contact)
    └── banner02.jpg    ← Page banner (About)
```

---

## 2. How to Change Business Name

The business name appears in these files. Open each file and use **Find & Replace** (Ctrl+H):

- Find: `Precision Auto Diagnostics & Repair`
- Replace with: the real business name

Also update the shorter version:
- Find: `Precision Auto Repair`
- Replace with: short version of the name

Files to update: `index.html`, `services.html`, `about.html`, `contact.html`, `thank-you.html`

---

## 3. How to Change Phone Number

The phone number appears in TWO formats. Both must be updated.

**Visible format** (what people read):
- Find: `+1 (916) 927-4126`
- Replace with the real number, e.g. `(555) 123-4567`

**Clickable format** (for phone links):
- Find: `tel:+19169274126`
- Replace with the real number, e.g. `tel:+15551234567`
  - Always start with `tel:+1` then the 10-digit number, no spaces or dashes

Do this in ALL 5 HTML files.

---

## 4. How to Change Email Address

The contact form sends messages to: `roccify@gmail.com`

To change it:
1. Open each HTML file
2. Find: `formsubmit.co/roccify@gmail.com`
3. Replace with: `formsubmit.co/YOUR-EMAIL@gmail.com`

Do this in all 5 HTML files (each footer has a form too).

---

## 5. How to Change Text Content

### Hero Section (Homepage — index.html)
Look for the section with `class="hero"`. Inside it you'll find:
- The main headline: change the `<h1>` text
- The subtitle paragraph below it
- The two buttons

### About Section (Homepage)
Look for `class="intro__text"`. Change:
- The heading (`<h2>`)
- The two paragraphs

### Services Text
Each service is in `services.html`. Find the service by its `id`, for example `id="brake-repair"`. Update:
- The heading (`<h2>`)
- The description paragraph
- The bullet points under "Common Signs"
- The benefit boxes

### Contact Information
In `contact.html`, look for `class="contact-info"`. Update:
- Phone number
- Email address
- Street address
- Business hours

### Business Hours
The hours appear in:
1. The top bar (all pages): find `Mon–Fri 8h–17h`
2. The footer (all pages): find `Opening hours: Mon–Fri 8h–17h`
3. The contact page info box

---

## 6. How to Change Links

### Social Media Links
Look for these 4 links in the top bar of every page:
```
href="https://facebook.com"
href="https://x.com"
href="https://instagram.com"
href="https://yelp.com"
```
Replace each with the real social media profile URL.

### Navigation Links
The navigation links use simple file names (`index.html`, `services.html`, etc.). These work automatically when all files are in the same folder. Do not change them unless you move files.

---

## 7. How to Replace Images

### Step 1 — Prepare your images
Make sure each image is the right size (see Image Usage Map below). Save them as JPG files.

### Step 2 — Name them correctly
Use the EXACT same file names listed in the project structure above. For example, the homepage hero must be named `hero01.jpg`.

### Step 3 — Upload to the images folder
Place your new images in the `images/` folder. When prompted to replace, click YES.

### ⚠ Important
- Keep all file names exactly the same (all lowercase, correct extension)
- If you use a PNG instead of JPG, you must update the `src` in the HTML file too

---

## 8. Image Usage Map

| File | Used On | Recommended Size |
|------|---------|-----------------|
| `hero01.jpg` | Homepage hero background | 1920×1080 |
| `about01.jpg` | Homepage intro (left image) | 1000×800 |
| `about02.jpg` | Homepage intro (right image) | 1000×800 |
| `service01.jpg` | Brake Repair card | 800×600 |
| `service02.jpg` | Engine Diagnostics card | 800×600 |
| `service03.jpg` | Transmission card | 800×600 |
| `service04.jpg` | AC & Heating card | 800×600 |
| `service05.jpg` | Suspension card | 800×600 |
| `service06.jpg` | Oil Change card | 800×600 |
| `faq01.jpg` | FAQ section (right side) | 800×700 |
| `cta01.jpg` | Dark CTA banner background (all pages) | 1920×600 |
| `num01.jpg` | "01 Diagnostic" numbered section | 640×480 |
| `num02.jpg` | "02 Inspection" numbered section | 640×480 |
| `num03.jpg` | "03 Repair" numbered section | 640×480 |
| `team01.jpg` | Team member 1 | 400×533 |
| `team02.jpg` | Team member 2 | 400×533 |
| `team03.jpg` | Team member 3 | 400×533 |
| `team04.jpg` | Team member 4 | 400×533 |
| `footer01.jpg` | Footer left column (all pages) | 400×600 |
| `banner01.jpg` | Page top banner (Services, Contact) | 1920×600 |
| `banner02.jpg` | Page top banner (About) | 1920×600 |

**Where to find free photos:**
- [Unsplash](https://unsplash.com) — search "mechanic", "auto repair", "car workshop"
- [Pexels](https://pexels.com) — same search terms
- These are completely free to use

---

## 9. How to Replace the Favicon

The favicon is the small icon that appears in the browser tab.

**Current file:** `images/favicon.svg`

**To replace it:**
1. Create a new icon file (recommended: 512×512 PNG or SVG)
2. Name it `favicon.svg` (or `favicon.png`)
3. Replace the file in the `images/` folder
4. If you use PNG instead of SVG, open each HTML file and change:
   ```
   href="images/favicon.svg"
   ```
   to:
   ```
   href="images/favicon.png"
   ```

**Free favicon tools:**
- [favicon.io](https://favicon.io) — type initials or upload a logo
- [realfavicongenerator.net](https://realfavicongenerator.net) — professional multi-size favicon

---

## 10. About Client Customization Checklist

When onboarding a new client, update these items:

- [ ] Business name (all 5 HTML files)
- [ ] Phone number — visible format AND tel: link (all 5 files)
- [ ] Email address in form actions (all 5 files)
- [ ] Street address (contact.html + Google Maps link)
- [ ] Business hours (top bar + footer + contact info box)
- [ ] Service area description (contact.html)
- [ ] About text (index.html intro + about.html story)
- [ ] Service names and descriptions (services.html)
- [ ] Testimonials — names, cities, and quotes (index.html + about.html)
- [ ] Team member names and roles (about.html)
- [ ] Social media links — 4 links in top bar (all pages)
- [ ] Form email — formsubmit.co address (all 5 files)
- [ ] All 21 images replaced with real client photos
- [ ] Favicon updated with client brand
- [ ] Colors (if different from navy #1f3a5f and yellow #f5b800) — edit `css/style.css` lines 1–10

**Colors are in `css/style.css` at the very top:**
```css
:root {
  --navy: #1f3a5f;        ← Main dark blue
  --navy-dark: #0d1b2a;   ← Darkest background
  --yellow: #f5b800;      ← Accent yellow/gold
  ...
}
```
Change these hex values to update the entire color scheme at once.

---

## 11. Deployment Guide

### Step 1 — Test locally
Open `index.html` in a web browser (double-click the file). Check all 4 pages look correct.

### Step 2 — Upload to GitHub

1. Go to [github.com](https://github.com) and create a free account if you don't have one
2. Click **"New repository"**
3. Name it (e.g. `precision-auto-website`)
4. Click **"Create repository"**
5. Upload all files by dragging them into GitHub's file upload area
   - OR use GitHub Desktop app (easier for beginners)

### Step 3 — Deploy with Vercel (free)

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** and sign in with your GitHub account
3. Click **"Add New Project"**
4. Select your GitHub repository
5. Click **"Deploy"** — no settings needed, Vercel detects static HTML automatically
6. In about 60 seconds your site is live at a URL like `your-project.vercel.app`

### Step 4 — Connect a custom domain (optional)

1. In Vercel, go to your project → **Settings** → **Domains**
2. Type in your domain name (e.g. `precisionautorepairca.com`)
3. Follow Vercel's instructions to update your DNS records at your domain registrar

### Updating the site later

1. Edit files on your computer
2. Upload the changed files to GitHub (replacing the old ones)
3. Vercel automatically redeploys within 1–2 minutes

---

## 12. Contact Form Setup

The contact form uses **FormSubmit** (free, no account needed).

**Current setup:** Forms send to `roccify@gmail.com`

**After deployment:**
1. Submit the contact form once from the live site
2. FormSubmit will send a confirmation email to that address
3. Click **Activate** in the email
4. The form will now work correctly

If you don't click Activate, forms will NOT be delivered.

---

*Built by [SiteForge](https://www.siteforgeonline.com) — Professional websites for local service businesses.*
