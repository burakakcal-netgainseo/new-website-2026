# [COMPANY NAME] Website: Setup Guide

Plain HTML/CSS/JS. No build step. Double-click `index.html` to preview.

## Files

| File | What it is |
|---|---|
| `index.html` | Home |
| `services.html` | Services (each service has an anchor, e.g. `services.html#packing`) |
| `service-areas.html` | Service Areas |
| `about.html` | About |
| `faq.html` | FAQ (includes FAQPage schema) |
| `quote.html` | Get a Quote / Contact form, map, hours |
| `thank-you.html` | Shown after the form is sent (hidden from Google) |
| `404.html` | "Page not found" page (Netlify uses it automatically) |
| `css/styles.css` | All styles. Brand colours are at the top. |
| `js/main.js` | Menu, form validation, form sending |
| `sitemap.xml`, `robots.txt` | For Google |
| `favicon.svg` | Browser-tab icon |
| `images/` | Put your photos here |

## Find & replace (do these across ALL files)

Use your editor's "Replace in files" (VS Code: Ctrl+Shift+H).

**Business details**
- [ ] `[COMPANY NAME]`
- [ ] `[PHONE]`: write it like `705-555-0123`. It's also used in `tel:` links, which work with dashes.
- [ ] `[EMAIL]`
- [ ] `[STREET ADDRESS]`
- [ ] `[POSTAL CODE]`
- [ ] `[HOURS — e.g. Mon–Sat 7am–7pm]`: the hours people see on the page
- [ ] `[HOURS e.g. Mo-Sa 07:00-19:00]`: the same hours in Google's format (in the JSON-LD schema)
- [ ] `[YEARS]`: years in business
- [ ] `[YEAR FOUNDED]`
- [ ] `[OWNER NAME]`
- [ ] `[RESPONSE TIME e.g. 1 business day]`
- [ ] `[PRICE RANGE e.g. $$]`: in the schema
- [ ] `[LATITUDE]` / `[LONGITUDE]`: right-click your location in Google Maps to copy them

**Website & links**
- [ ] `[YOUR-DOMAIN]`: e.g. `www.yourmovers.ca` (used in canonical links, Open Graph tags, schema, sitemap.xml and robots.txt)
- [ ] `[GOOGLE BUSINESS PROFILE URL]`, `[FACEBOOK URL]`, `[INSTAGRAM URL]`: in the schema. Delete any you don't have.
- [ ] `[GOOGLE REVIEWS URL]`: the "Read our Google reviews" button on the home page
- [ ] `[FORMSPREE-FORM-ID]`: only if you use Formspree (see below)

**Content to confirm (search for `[CONFIRM`)**
- [ ] Home hero: "7 days a week": change to match your hours
- [ ] Home "Why choose us": "background-checked": keep only if true
- [ ] Services → Storage: describe your actual storage option
- [ ] Service Areas → long-distance: "quoted as a flat price"
- [ ] FAQ: pricing model, how far ahead to book, what's included, insurance coverage, items you won't move, cancellation policy, packing supplies, payment methods
- [ ] About: your story (replace the paragraphs and the yellow placeholder note), stats (`[#]`, `[#.#]★`, fleet size)
- [ ] About → team: `[Name]` and `[Role…]` for each card, or delete that section

**Reviews**
- [ ] Home page: replace all four sample reviews with real Google reviews (with the customer's permission). Delete the orange `[Sample review…]` tag and replace `[Customer name]`.

**Images**
- [ ] The site now uses free stock photos from Unsplash (free for commercial use, no credit required; a small "Photos: Unsplash" link is in the footer). They load straight from Unsplash, so the site needs an internet connection to show them.
- [ ] When you have real photos of your trucks and crew, swap them in. Real photos build more trust than stock. Save them in `images/` (compressed with squoosh.app, under ~200 KB each), then in the HTML change both the `src` and `srcset` of that `<img>` to e.g. `images/crew-loading.jpg`, and update the `alt` text.
- [ ] About → team cards show an icon instead of stock faces, so visitors aren't misled. Replace with real crew photos when you have them.
- [ ] Social sharing image (`og:image`) and schema `image` currently use the hero photo. Swap to your own 1200×630 photo later.
- [ ] `images/logo.png`: your logo (used in the schema).
- [ ] Map on `quote.html` currently shows Barrie. Replace its `src` with your own Google Maps embed to pin your exact address.

## The quote form

The form checks name, phone (10 digits), email, both addresses, date (today or later) and home size before sending. It works two ways. Pick one:

**A. Netlify Forms (already set up).** Host on Netlify, then go to **Site configuration → Forms → Enable form detection** and redeploy. Submissions appear in Netlify, and you can turn on email notifications there. The free tier includes 100 submissions per month.

**B. Formspree (any host, e.g. GitHub Pages).** Sign up at formspree.io and create a form. In `quote.html`, change `action="thank-you.html"` to `action="https://formspree.io/f/YOUR-ID"`. The script sends the form in the background and then shows `thank-you.html`.

Before launch, send one test quote from your phone.

## Put the site live

**Option 1: Netlify drag-and-drop (easiest)**
1. Create a free account at netlify.com.
2. Go to **Sites → Add new site → Deploy manually**, then drag this whole folder onto the page.
3. Your site is live at a `something.netlify.app` address. Enable form detection (see above).
4. To update the site later, drag the folder onto the **Deploys** tab again.

**Option 2: GitHub Pages**
1. Create a GitHub account and a new public repository.
2. Click **Add file → Upload files** and upload everything in this folder, keeping the `css` and `js` folders.
3. Go to **Settings → Pages → Deploy from a branch → main / root**.
4. Use Formspree for the form (GitHub Pages can't receive form submissions).

## Connect your domain

1. Buy a `.ca` domain from a registrar (e.g. Namecheap, GoDaddy, CIRA-certified registrars).
2. **Netlify:** go to **Domain management → Add a domain** and follow the prompts. Either point your registrar's nameservers to Netlify, or add the records Netlify shows you (an `A` record for the root domain and a `CNAME` record for `www`).
3. **GitHub Pages:** go to **Settings → Pages → Custom domain** and enter your domain. At your registrar, add the `A` records GitHub lists and a `CNAME` for `www` pointing to `yourname.github.io`.
4. Turn on **HTTPS** (automatic on both; it can take up to 24 hours).
5. Replace `[YOUR-DOMAIN]` in all files if you haven't already, then re-upload.

## After launch (local SEO)
- Submit `https://your-domain/sitemap.xml` in Google Search Console.
- Claim and complete your **Google Business Profile**, using the same name, address and phone as the site. This matters most for "movers Barrie" searches.
- Ask happy customers for Google reviews, then add the best ones to the home page.
- Test the schema at search.google.com/test/rich-results.
