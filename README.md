# Portfolio website

A responsive portfolio built with React 19 and Vite. It showcases projects, skills, and experience, and it is set up for fast production builds and automatic deployment to GitHub Pages.

**Live site:** https://your-username.github.io/portfolio-website/ (replace after deployment)
**Repository:** https://github.com/your-username/portfolio-website (replace after you create it)

![Desktop view](docs/screenshots/desktop-full-page.png)

![Mobile view on an emulated iPhone 13](docs/screenshots/mobile-top.png)

## Features

- Sections for About, Projects, Skills, Resume, and Contact, with a sticky header and a skip link
- Projects shown as an index: each has a thumbnail and a "Show details" toggle that is fully keyboard accessible
- Contact form with validation and clear error messages. It opens the visitor's email app with the message filled in, so it needs no server
- Downloadable résumé as a PDF
- Responsive layout from 360 px phones to wide desktops, with no horizontal scrolling
- Respects the visitor's reduced-motion setting
- Each lazy-loaded section has its own error boundary with a reload option

## Design direction

The site uses a cool grey paper background, Newsreader for headings, and Hanken Grotesk for text. Oxblood is the only accent, and it appears only on interaction (hover, focus, and the open project details). Projects are laid out as a ruled index rather than a grid of cards, and text is left-aligned throughout. Headings are sentence case and there are no decorative labels, numbered markers, or arrows in links.

Before building, I wrote a short token plan (colors, type, layout, principles) and checked it against the generic portfolio look. The design avoids the cream background, terracotta accent, and card grid that most generated portfolios use.

## Tech stack

- React 19 with function components and hooks
- Vite 8 for development and production builds
- Plain CSS with custom properties (no UI framework)
- Self-hosted fonts through the `@fontsource-variable` packages, so the site makes no third-party font requests
- GitHub Actions for automatic deployment

## Project structure

```
portfolio-website/
├── .github/workflows/deploy.yml   Builds and deploys to GitHub Pages on push
├── docs/screenshots/              Screenshots used in this README
├── public/                        Copied as-is: favicon, resume.pdf, project images
├── scripts/smoke-test.py          Browser test for the built site
├── src/
│   ├── components/                One file per section, plus the error boundary
│   ├── data/portfolio.js          All text, links, projects, and skills (edit this)
│   ├── lib/publicUrl.js           Builds URLs for files in public/
│   ├── App.jsx                    Page layout and lazy-loaded sections
│   ├── index.css                  Design tokens and all styles
│   └── main.jsx                   Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Getting started

Requires Node.js 20.19 or newer, or 22.12 or newer. The deployment workflow uses Node 22.

```bash
npm install
npm run dev        # starts the development server at http://localhost:5173
```

## Editing the content

Open `src/data/portfolio.js`. It holds every piece of text, link, project, skill, and résumé entry on the site, so you rarely need to touch the components. Then replace these before deploying:

1. `profile`: your name, role, email, and social links
2. `projects`: your own projects, with screenshots in `public/images/` (set `image.src` to match)
3. `resume`: your experience and education
4. `public/resume.pdf`: replace the placeholder with your real résumé
5. The `<title>` and `<meta name="description">` in `index.html`

## Production build

```bash
npm run build
```

This writes the optimized site to `dist/`. The build finishes with no warnings. Measured sizes from the final build:

| File | Size | Gzipped | When it loads |
| --- | --- | --- | --- |
| `assets/react-vendor-*.js` (React and React DOM) | 218.25 kB | 68.13 kB | First visit, cached separately from the site code |
| `assets/index-*.js` (app code) | 11.10 kB | 4.47 kB | First visit |
| `assets/index-*.css` (all styles) | 12.10 kB | 4.53 kB | First visit |
| `Projects-*.js` | 1.85 kB | 0.76 kB | When the Projects section mounts |
| `Skills-*.js` | 0.66 kB | 0.32 kB | When the Skills section mounts |
| `Resume-*.js` | 1.17 kB | 0.48 kB | When the Resume section mounts |
| `Contact-*.js` | 2.90 kB | 1.24 kB | When the Contact section mounts |
| Newsreader, Latin, regular and italic (woff2) | 58.08 kB and 64.52 kB | already compressed | First paint, because the hero uses both |
| Hanken Grotesk, Latin (woff2) | 34.70 kB | already compressed | First paint |

JavaScript and CSS needed for the first screen come to about 77 kB gzipped. Fonts add about 158 kB, and they are the largest part of what a visitor downloads. The Latin-extended and Vietnamese font subsets are included in `dist/`, but browsers download them only when a page uses characters from those ranges.

## Verifying the production build locally

Serve the build the way it will be served in production:

```bash
npm run build
npm run preview          # serves dist/ at http://localhost:4173
```

Then run the browser test. It checks the page in a real browser, not just the files:

```bash
pip install playwright
python -m playwright install chromium
python scripts/smoke-test.py                    # tests http://localhost:4173/
SITE_URL=https://your-domain.com/ python scripts/smoke-test.py   # tests a deployed site
```

The script writes screenshots to `screenshots/`. It exits with code 1 if any check fails.

### Results from the build I verified

I ran the build from a sub-path (`/portfolio-website/`), matching how GitHub Pages serves a project site.

- **Smoke test: 31 of 31 checks passed** in headless Chromium 158. The checks cover page load with no console errors, no third-party requests, the skip link, bundled fonts, lazy-loaded project images, the project details toggle, the header navigation, contact form validation and submission, the résumé link and PDF, horizontal overflow at 360, 390, 768, 1024, and 1440 px, emulated iPhone 13 and Pixel 7 devices, and recovery when a section's code fails to download.
- **Lighthouse (mobile, simulated throttling):** Performance 84, Accessibility 100, Best Practices 100, SEO 100. First Contentful Paint 3.3 s, Largest Contentful Paint 3.4 s, Total Blocking Time 50 ms, Cumulative Layout Shift 0.002.

These runs used Chromium only. Firefox and Safari were not available in the environment where I built the site, so the cross-browser checklist below is still required.

## Deploying to GitHub Pages

GitHub Pages hosts the site for free, serves it over HTTPS, and redeploys every time you push to `main`.

1. **Create the repository.** On GitHub, create a public repository named `portfolio-website`. Public is required for free GitHub Pages.
2. **Push the code.** From the project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/your-username/portfolio-website.git
   git push -u origin main
   ```
3. **Turn on GitHub Pages.** Open the repository's **Settings**, go to **Pages**, and under **Build and deployment** choose **Source: GitHub Actions**.
4. **Wait for the first deployment.** Open the **Actions** tab and wait for "Deploy to GitHub Pages" to finish. The site will be at `https://your-username.github.io/portfolio-website/`.
5. **Update the links.** Put the live URL and repository link at the top of this README.

Pages is configured to work at both a sub-path and a custom domain because `vite.config.js` uses a relative base (`base: "./"`). The file `public/.nojekyll` tells GitHub Pages to serve the build as-is rather than process it with Jekyll.

Vercel and Netlify also work with no changes. Import the repository, set the build command to `npm run build` and the output directory to `dist`.

## Custom domain and SSL

You need a domain name from a registrar such as Namecheap, Cloudflare, or Google Domains.

1. In **Settings → Pages → Custom domain**, enter your domain, for example `www.yourdomain.com`, and save. GitHub adds a `CNAME` file to the repository for you.
2. At your registrar, create the DNS records:
   - For `www.yourdomain.com`: a CNAME record pointing to `your-username.github.io`
   - For a bare domain such as `yourdomain.com`: four A records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. Check GitHub's current documentation for these addresses before you rely on them.
3. Wait for DNS to update. This can take from a few minutes to a day.
4. GitHub issues a free SSL certificate from Let's Encrypt automatically. When it is ready, tick **Enforce HTTPS** in the same settings page. You don't install or renew certificates yourself.
5. Confirm the site loads at `https://` with a padlock, and that `http://` redirects to it.

If you use Vercel or Netlify instead, add the domain in the provider's dashboard, update DNS with the records they show, and HTTPS is issued automatically.

## Testing checklist

### Automated checks

Run `python scripts/smoke-test.py` against each deployed URL. Passing checks don't replace the manual checks below.

### Cross-browser testing

Test the live site in each browser and record the result. The Chromium results above only cover the Chromium engine. Chrome and Edge share that engine, but Edge has its own versions and extensions, and Firefox and Safari use different engines, so each browser needs a direct test.

| Browser | Layout | Navigation | Project details | Contact form | Résumé download | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Chrome (Windows or macOS) | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Edge (Windows) | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Firefox (Windows or macOS) | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Safari (macOS) | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Safari (iPhone) | [ ] | [ ] | [ ] | [ ] | [ ] | |
| Chrome (Android) | [ ] | [ ] | [ ] | [ ] | [ ] | |

Pay particular attention to Safari's handling of the `aspect-ratio` property on project images, of `scroll-behavior: smooth`, and of `mailto:` links, which some browsers and mail clients handle differently.

### Responsive checks

Check each size in the browser's device toolbar, and on at least one real phone.

- [ ] 360 px (small Android): no horizontal scrolling, nav links wrap cleanly
- [ ] 390 px (iPhone 13 and similar): hero name fits on one or two lines
- [ ] 768 px (tablet portrait): project thumbnails sit beside the text
- [ ] 1024 px (tablet landscape): section headings sit in the left column
- [ ] 1440 px (desktop): content is centered with comfortable line lengths
- [ ] Rotating a phone to landscape keeps the layout intact

### Accessibility checks

- [ ] Tab through the page: the skip link appears first, and every control shows a clear focus ring
- [ ] Turn on a screen reader (VoiceOver, NVDA, or TalkBack) and check that headings, buttons, and form errors are announced
- [ ] Turn on "Reduce motion" in the operating system and check that smooth scrolling is off

## Challenges and solutions

These are the problems I ran into while building and checking this site, and how I resolved them.

1. **Asset paths broke under a sub-path.** GitHub Pages serves project sites at `/repo-name/`, so root-relative URLs would load files from the wrong place. Setting Vite's `base` to `"./"` fixed it, and `publicUrl()` builds URLs for files in `public/`. I considered an environment variable for the base path, but a value set for a sub-path would break a custom domain, so I didn't use it.

2. **A section could fail to load and leave a blank gap.** Code splitting means a network drop or a redeploy can make a section's code fail to download. React's `lazy` remembers a failed import, so a "try again" button that only re-renders does not help. Each lazy section now sits inside an error boundary with a **Reload page** button. The smoke test blocks one section's code and confirms the rest of the page still works.

3. **Layout jumped while sections loaded.** The loading placeholder reserves height, and images declare `width` and `height` with a fixed aspect ratio. Cumulative Layout Shift measured 0.002 in Lighthouse.

4. **The serif font was too large.** The Latin file with the optical-size axis was 132 kB, compared with 58 kB for the weight-only file. The layout doesn't need the optical-size axis, so I used the smaller file, which saved about 74 kB for the regular style alone.

5. **A build warning from the config.** `npm init` creates a `package.json` without `"type": "module"`, and Vite warned that the config was being loaded as CommonJS. Adding the field removed the warning.

6. **Lazy image loading had no visible effect on this page.** All four project thumbnails loaded during the first page load, on desktop and on both phone emulations. Browsers start loading `loading="lazy"` images once they are within a set distance of the viewport, and this page is short enough that Projects falls within that distance. The attribute is in place and will matter for longer project lists, but I haven't counted it as a measured saving.

7. **The first paint waits for JavaScript.** The page is rendered in the browser, so the HTML is empty until the React bundle runs. This is the main reason First Contentful Paint is 3.3 s in the mobile simulation, and it is the biggest opportunity for improvement (see the next steps).

8. **The contact form has no server.** Submitting opens the visitor's email app with the message filled in. If the visitor has no email app set up, nothing is sent. For guaranteed delivery, connect the form to a form service such as Formspree or Web3Forms.

## Next steps

- **Prerender the static HTML** at build time, so the hero text is visible before the JavaScript loads. This is the single change most likely to raise the performance score.
- **Subset the fonts** to the characters the site uses, to reduce the font download further.
- **Add unit tests with Vitest** for the contact form validation.
- **Add a dark color scheme** using the `prefers-color-scheme` media query.

## Submission checklist

- [ ] Replaced all sample content in `src/data/portfolio.js` and `public/resume.pdf`
- [ ] Added real project screenshots to `public/images/`
- [ ] Ran `npm run build` and `python scripts/smoke-test.py` successfully
- [ ] Deployed to GitHub Pages and checked the live URL
- [ ] Added a custom domain with HTTPS enforced (optional)
- [ ] Completed the cross-browser and responsive checklists above
- [ ] Updated the live site and repository links at the top of this README
