# Chiron Rawal: Portfolio

A static website (no build step). Open `index.html` in a browser to preview it.

## Change the content
Everything on the page comes from `js/content.js`. Edit the text and numbers, save, and refresh.
- Add a project link: inside a project, add `links: [ { label: "GitHub", url: "https://github.com/ChironRawal/repo-name" } ]`
- Add an internship or job: put it in `experience: [ ... ]`. The "Timeline" section then becomes a normal experience timeline.
- Change colours: the variables at the top of `css/style.css` (`--lime`, `--lav`, `--sky`, `--peach`).
- Replace the resume: overwrite `Chiron_Rawal_Resume.pdf` with the new file (same name).

## Files
- `index.html` page shell
- `css/style.css` styling
- `js/content.js` all the words and numbers
- `js/main.js` builds the page and runs the animations
- `vendor/three/` Three.js (MIT licence included)

## Put it online (GitHub Pages)
1. Create a new public repository on GitHub, for example `portfolio`.
2. Upload all files from this folder (keep the folder structure).
3. Repository Settings, then Pages, then Source: "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a minute the site is live at `https://ChironRawal.github.io/portfolio/`.
Netlify also works: drag this folder onto app.netlify.com/drop.

Note: the resume PDF will be public once the site is online.
