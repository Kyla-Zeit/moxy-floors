# Moxy Floors — Website Concept

A flooring company website concept built with **HTML, CSS, and JavaScript**.

> **Portfolio concept:** This is a front-end concept demo. The quote form does not send messages, and the testimonials and partner logos are sample content.

**[View the live demo](https://kyla-zeit.github.io/moxy-floors/)**

## What is included

- A single-page site with about, services, portfolio, process, sample testimonials, frequently asked questions, sample partner logos, and contact sections
- Responsive layout for desktop, tablet, and mobile
- A portfolio lightbox, a testimonial carousel, smooth scrolling, and reduced-motion support
- Description, Open Graph, and Twitter card meta tags, plus `robots.txt` and `sitemap.xml` pointing at the live demo

## Project structure

```text
moxy-floors/
├── assets/
│   ├── hero-bg.jpg
│   ├── logo.png
│   └── portfolio/     # portfolio1.jpg to portfolio4.jpg
├── index.html         # the single page
├── style.css          # stylesheet (not minified)
├── script.js          # lightbox, carousel, and form behaviour
├── robots.txt
├── sitemap.xml
└── LAUNCH_NOTES.txt
```

## Run locally

No build step or dependencies are required. Serve the folder with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Deployment

The live demo is deployed with GitHub Pages from the `main` branch:

https://kyla-zeit.github.io/moxy-floors/

## Licence

No licence is granted for reuse of this code or content. The business name, logo, and photographs belong to their respective owners.
