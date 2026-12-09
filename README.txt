# Shravi Shukla — Portfolio redesign

This folder is a static HTML/CSS/JavaScript portfolio for GitHub Pages.

## Files
- `index.html` — homepage and about section
- `projects.html` — project gallery
- `contact.html` — contact links
- `home.css` — shared responsive styling
- `home.js` — reveal animations, iPod-style navigation and sound toggle

## Preview locally
Open `index.html` in a browser. For a local server, run:
`python -m http.server 5500`
Then visit `http://localhost:5500`.

## Deploy to GitHub Pages
Upload/commit the contents of this folder to the `portfolio-redesign` branch, keeping the files in the repository root. GitHub Pages should continue to deploy from `portfolio-redesign` / `(root)`.

## Notes
- Original images, videos, audio and resume are retained.
- Sound is off by default and only starts after the visitor clicks the sound control.
- Project descriptions are based on the existing portfolio pages and resume, plus the Dota 2 project already discussed.
- No contact form is included because a static GitHub Pages site cannot process form submissions by itself; email and profile links work directly.
