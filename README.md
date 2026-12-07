# BlogHub — Static Frontend

A modern, responsive multi-page blogging platform prototype prepared for the BlogHub SRS.

## Included
- 15 public HTML pages
- Modern editorial UI
- Responsive mobile/tablet/desktop layout
- Centralized dummy data: 22 articles, 11 categories, 8 authors, 50 comments, 10 testimonials
- Dark mode with localStorage
- Search/filter/sort interactions
- Like, follow and copy-link interactions
- Contact/newsletter demo forms
- Legal pages with sticky table of contents
- 404 page
- Minimal custom JavaScript; no React/Vue/Angular/jQuery

## Run
1. Extract/open this folder in VS Code.
2. Open `index.html` directly, or use VS Code Live Server for the best experience.
3. Internet is recommended because demo images, Bootstrap Icons and fonts are loaded from CDNs.

## Pages
index.html, about.html, blogs.html, blog-details.html, categories.html, authors.html,
author-profile.html, contact.html, search-results.html, login.html, register.html,
forgot-password.html, privacy.html, terms.html, 404.html

## Laravel integration
The data is centralized in `assets/js/data.js` and reusable rendering helpers are in
`assets/js/components.js`, making it straightforward to replace dummy data with Laravel
Blade/database data later.
