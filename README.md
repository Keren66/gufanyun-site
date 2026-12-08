# Zhuyeqing — export site (gufanyun.xyz)

English-language brand and trade site for Zhuyeqing (竹叶青), high-mountain green tea from Mount Emei,
Sichuan — built for the overseas business: importers, distributors, speciality retail, HORECA and
private label.

No build step, no framework, no external requests. Open `index.html`, or upload the folder as-is.

## Pages

```
index.html      Hero, philosophy, the three grades, proof numbers, trade offer, quote, CTA
teas.html       Lun Dao / Jing Xin / Pin Wei in detail + brewing reference table
origin.html     Mount Emei terroir, four-step craft, batch-level quality control
export.html     Who we supply, compliance documents, private label, timeline, markets
heritage.html   House story, milestones, awards, responsibility
contact.html    Trade enquiry form (mail client handoff) + contact@gufanyun.xyz
404.html        Not found
```

Supporting files: `assets/css/style.css` (all styling, tokens in `:root`),
`assets/css/fonts.css` + `assets/fonts/*.woff2` (self-hosted Bricolage Grotesque, Inter,
Instrument Serif — latin + latin-ext only), `assets/js/main.js` (nav, reveal, form),
`assets/img/*.jpg` (6 images), `robots.txt`, `sitemap.xml`, `assets/favicon.svg`.

## Design

Deep navy (`#070F1E`) and metallic gold (`#D8B87A`) following the client's own site
(`zhuyeqing-tea.com`): near-black surfaces, gold display accents, thin gold hairlines, serif italic
for emphasis and pull-quotes (Instrument Serif), Bricolage Grotesque for headings, Inter for body,
monospace for labels. Every colour is a CSS custom property — edit the token block at the top of
`style.css` to re-theme the whole site.

Fonts are self-hosted because `fonts.googleapis.com` is unreliable on mainland networks; a failed
font load would collapse the design to system fallbacks.

## Preview

```bash
cd "C:\Users\ZHANG KEREN\Desktop\部署网站\gufanyun"
python -m http.server 8138      # http://localhost:8138/
```

`?nomotion=1` on any URL disables scroll-reveal (screenshots, printing).

## Deploy

```bash
aws s3 sync . s3://<bucket> --delete --exclude "README.md"
aws cloudfront create-invalidation --distribution-id <DIST_ID> --paths "/*"
```

Any static host works: `index.html` is the default document, `404.html` the error document.

## Copy that must be confirmed by the client before publication

The customer supplied the reference site and the domain; the trade copy was written to be accurate
to the published brand record, but these lines are business claims and should be signed off:

1. **Awards** — Monde Selection Grand Gold ("Brussels"), World Green Tea Competition gold, Expo 2020
   Dubai. The reference site shows Monde Selection Grand Gold for the jasmine line; confirm which SKU
   holds which medal and the year, and adjust `heritage.html` / the home strip accordingly.
2. **Market claim** — "No.1 in China's high-end green tea, 2006–2023 (China Tea Marketing
   Association)". Footnote already appears on the home page and `heritage.html`; keep the wording the
   brand uses in its own disclaimer.
3. **Grades and formats** — Lun Dao / Jing Xin / Pin Wei, 60 g / 120 g caskets, 100 g / 250 g tins,
   2 g / 3 g sachets, HORECA packs. Confirm the export catalogue before publishing.
4. **Operational claims** — 21-day pre-Qingming window, 800–1,500 m elevation, four rounds of
   selection, residue testing to EU / JP / US / Gulf limits, 6–8 week production lead time, air/sea
   timings, and "buyers hosted during the picking window". Replace with the export office's real
   numbers.
5. **Garden and facility wording** — "gardens, workshop and grading room on the Emei slope" and the
   Emeishan address: confirm the exact legal address to print.
6. **Contact** — `contact@gufanyun.xyz` is the only address on the site; the mailbox must exist. The
   form composes a `mailto:` and stores nothing; wire it to Lambda + SES if server-side capture is
   wanted (edit the submit handler in `assets/js/main.js`).

Images are AI-generated (terraces, leaf macro, brewing, gift casket, hand firing, cupping table) —
swap in brand photography when available, keeping the 4:3 hero/split crops and 16:10 product cards.

## Verified

- `check-site.py`: 7 pages; internal links, anchors, IDs and tag balance clean; one email address in
  the whole tree; no third-party font requests.
- Headless Chrome 1440 px render of every page, no console errors; 390 px iframe probe reports
  `scrollWidth == clientWidth` (tables scroll inside their own container).
