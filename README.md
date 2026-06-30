# Sai Likhith Reddy — Network &amp; Security Engineering Portfolio

A single-page, handcrafted portfolio site (HTML5 / CSS3 / vanilla JavaScript — no
frameworks, no build step) built from the resume content of Sai Likhith Reddy
Koonreddy, a CSE undergraduate targeting Network Engineer Trainee / NOC Engineer /
Network Support Engineer roles.

## Features

- Matte-black + blood-red theme with a terminal / network-topology visual language
- Animated hero with a canvas-based network node background and a typed `nmap`-style
  terminal simulation
- Filterable skills grid with animated progress bars, grouped by category
- Certification timeline, filterable project cards, animated education timeline
- Hands-on labs section (used in place of formal work experience)
- Resume preview (inline PDF) + download button
- Contact section with a copy-to-clipboard email button and a static demo contact form
- FAQ accordion, animated counters, scroll progress bar, preloader, back-to-top button
- Fully responsive (mobile, tablet, desktop, ultra-wide), keyboard accessible,
  respects `prefers-reduced-motion`
- SEO: meta description/keywords, Open Graph + Twitter cards, canonical URL,
  Schema.org `Person` structured data, `robots.txt`, `sitemap.xml`

## File structure

```
/portfolio
  /assets
    /css/style.css
    /js/main.js
    /icons/favicon.svg
    /images/        (placeholder — add your headshot / OG image here)
    /resume/Sai_Likhith_Reddy_Resume.pdf
  index.html
  404.html
  robots.txt
  sitemap.xml
  README.md
  LICENSE
```

## Customization

- **Content**: all copy lives directly in `index.html`, organized by `<section id="...">`.
- **Skills data**: edit the `skills` array near the top of `assets/js/main.js` to
  add, remove, or re-score skills (each entry has `name`, `cat`, `level`).
- **Colors**: all theme colors are CSS custom properties at the top of
  `assets/css/style.css` (`:root { --red, --crimson, --bg, ... }`).
- **Resume PDF**: replace `assets/resume/Sai_Likhith_Reddy_Resume.pdf` with an
  updated file of the same name, or update the `href`/`src` references in
  `index.html` if you rename it.
- **Photo**: add a headshot to `assets/images/` and reference it in the hero
  section if desired (a placeholder is not included by default to avoid
  inventing imagery not in the original resume).
- **Contact form**: the form currently only shows a toast confirmation
  (`assets/js/main.js`, `contactForm` submit handler). Wire it to a service
  like Formspree, or your own backend, to actually receive messages.

## Local preview

No build tools required — just open `index.html` in a browser, or serve the
folder locally:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Deployment

### GitHub Pages
1. Push this folder's contents to a repository (e.g. `portfolio`).
2. In the repo, go to **Settings → Pages**, set the source branch to `main`
   (or `gh-pages`) and the folder to `/ (root)`.
3. Your site will be live at `https://<username>.github.io/<repo>/`.
4. Update the canonical URL, sitemap, and Open Graph URLs in `index.html` /
   `sitemap.xml` / `robots.txt` to match your actual GitHub Pages URL.

### Netlify
1. Drag-and-drop the project folder into the Netlify dashboard, or connect
   the GitHub repo.
2. Build command: none. Publish directory: `/` (root).

### Vercel
1. Import the GitHub repo in the Vercel dashboard.
2. Framework preset: **Other**. No build command needed — it will serve the
   static files directly.

### Cloudflare Pages
1. Connect the GitHub repo in the Cloudflare Pages dashboard.
2. Build command: none. Output directory: `/`.

No additional configuration is required for any of the four platforms above —
this is a fully static site.

## Credits

Design, copy structuring, and front-end build assembled around the resume
content of Sai Likhith Reddy Koonreddy. Fonts via Google Fonts
(Space Grotesk, JetBrains Mono, Inter).

## License

See `LICENSE`.
