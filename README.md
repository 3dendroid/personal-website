# personal-website

Personal site of Denis Sazonov, QA Engineer moving into DevOps.

Plain HTML/CSS/JS in `site/`, no build step. Every push to `main` runs HTML validation
and a link check, then deploys to GitHub Pages.

## Run locally

```bash
python3 -m http.server -d site 8000
```

## One-time setup

Repo **Settings → Pages → Source: GitHub Actions**.

## TODO

- Add `site/cv.pdf`, then remove the `cv.pdf` exclude in `lychee.toml`.
- Add an email button in the contact section (`site/index.html`).
