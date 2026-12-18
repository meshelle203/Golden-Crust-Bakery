# Golden Crust Bakery

A small three-page website for a neighbourhood bakery, built as a web development capstone project. The bakery name, menu and prices are sample content.

## Pages

- `index.html`: home page with an overview of the bakery and opening hours
- `menu.html`: menu with category filtering (breads, pastries, cakes)
- `contact.html`: order and enquiry form with validation

## Requirements checklist

| Requirement | How it is met |
|---|---|
| Two or more linked pages | Three pages, all linked from the shared navigation |
| Shared navigation | `<nav>` in the header of every page |
| Semantic HTML | `header`, `nav`, `main`, `section`, `article`, `footer` |
| Image alt text | Every `<img>` has an `alt`; the decorative logo uses `alt=""` |
| Form with labels | `contact.html`, every control has a `<label for>` |
| External CSS | `css/style.css` |
| Flexbox or Grid | Flexbox for header, nav and filters; Grid for hero and card layouts |
| Responsive | Fluid grids plus a media query at 768px |
| JavaScript (2+ features) | Mobile nav toggle, form validation, menu filtering |

## JavaScript features

- `js/nav.js`: mobile menu toggle (also closes with Escape)
- `js/form.js`: field-by-field validation with accessible error messages
- `js/menu.js`: filters menu items by category

## Run locally

Open `index.html` in a browser. No build step or dependencies.

## Deploying

Push to GitHub, then import the repository into Netlify, Vercel or GitHub Pages. No build command is needed and the publish directory is the project root.
