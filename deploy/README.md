# Heorhii Kutsurais, portfolio

Static site without a build step: https://heorhii-portfolio.vercel.app/

## Structure
```
.
├── index.html                  all texts, links and pictures
├── Heorhii_Kutsurais_CV.pdf    the file behind "Download CV"
├── vercel.json
└── assets/
    ├── site.css
    ├── site.js                 first screen, filter, video window
    └── img/
```

## How to change it
- **A game:** edit its `<article class="card">` in `index.html`. The first screen takes the title, the text, the links and the pictures from this card.
- **A game on the first screen:** add a `<button class="tile" data-game="...">` with the `id` of the card.
- **Pictures:** `name-1-s.webp` is the small picture for the card, `name-1.webp` is the same picture for the first screen.
- **The CV:** replace the PDF and keep its name.
- **Cache:** files in `assets` are kept by browsers for a year. After a change in `site.css` or `site.js` raise the number after `?v=` in `index.html`. Give a changed picture a new name.

## Publish
The Vercel project is not connected to GitHub, so a push alone does not update the site. Run this in the `deploy` folder:
```bash
vercel --prod
```
