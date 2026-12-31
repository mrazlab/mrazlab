# MRAZLab — Bioinformatics and Systems Medicine

Static academic website for MRAZLab, Universiti Kebangsaan Malaysia (UKM).
This package contains the existing website's HTML, CSS, JavaScript and portrait assets.
No npm, framework, server, API key or compilation is required.

## Deploy to GitHub Pages

1. Extract the ZIP file.
2. Create a new GitHub repository (for example, `mrazlab`).
3. Open the repository and choose **Add file → Upload files**. Upload the extracted
   files and the `portraits/` directory, keeping the directory structure.
   The repository root must contain `index.html`, not an enclosing folder.
   Alternatively, copy the extracted files into a local Git checkout and push them.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select the `main` branch and **/ (root)**, then click **Save**.
7. Once the Pages deployment finishes, GitHub will display the website URL,
   normally `https://YOUR-USERNAME.github.io/mrazlab/`.

Use relative paths as provided so the links and images work on a repository-based
GitHub Pages URL. GitHub Pages hosting is separate from the original ChatGPT Site.

## Files

- `index.html` — Home and research interests
- `research.html` — Research themes
- `publications.html` — Publication list and linked citation records
- `people.html` — Team member profiles, biography and research projects
- `databases-tools.html` — MYLOTWIN and RiboAI
- `contact.html` — Institutional/contact information
- `style.css` — Shared styling and responsive layouts
- `app.js` — Mobile navigation and automatic copyright year
- `portraits/` — Local profile photographs and placeholder
- `.nojekyll` — Serves the static files without Jekyll processing

## Update the website

Edit the relevant HTML page, then commit the change to GitHub.
Update `style.css` to change colours, typography or layouts and `app.js` for
navigation behaviour. Replace profile photographs in `portraits/` or update
their relative paths in `people.html`.

To preview on a Mac or Linux computer before publishing:

```sh
python3 -m http.server 8000
```

Run this command in the extracted directory and visit http://localhost:8000.

The package preserves the source website's published content. Review team
member biographies and portraits for permission to publish publicly before
enabling GitHub Pages.
