# erzascarlet63.github.io

A hand-built Jekyll site with a minimal black terminal look. No theme gem, no
framework, no external fonts, no trackers.

## What's in here

```
_config.yml          site settings (title, URL, author, plugins)
Gemfile              Jekyll + feed + sitemap
.devcontainer/       VS Code dev container (Ruby + Jekyll preinstalled)
.vscode/             tasks (Ctrl+Shift+B) and extension recommendations
index.html           home page
about.md             about page
archive.md           archive page
tags.md              tag index
404.md               not-found page
robots.txt           crawler rules + sitemap
_layouts/            default, home, post, page, archive, tags
_includes/           head, header, footer, post list, YouTube embed
_posts/              your existing posts (content unchanged)
assets/css/retro.css the whole design
assets/js/retro.js   small helper for image widths
assets/posts/        post images
assets/img/          avatar + favicons
CNAME                www.hussenberg.com
```

## Run it locally in VS Code (no Ruby install needed)

Ruby is not installed on your Windows machine, so use the included dev
container. Docker Desktop must be running.

1. Install the **Dev Containers** extension in VS Code.
2. Open the `retro-blog` folder in VS Code.
3. Press `F1` → **Dev Containers: Reopen in Container**.
4. Wait for the container to finish `bundle install`.
5. Open a terminal and run:

   ```bash
   bundle exec jekyll serve --host 0.0.0.0 --port 4000
   ```

   Or press `Ctrl+Shift+B` and choose **Jekyll: serve**.
6. Open <http://localhost:4000>. VS Code forwards port 4000 automatically.

### Manual Ruby option

If you prefer not to use Docker, install Ruby 3.3 + Devkit from
<https://rubyinstaller.org>, then:

```bash
gem install bundler
bundle install
bundle exec jekyll serve
```

## Run it locally with Docker only

From PowerShell, without VS Code:

```powershell
docker run --rm -p 4000:4000 -v "${PWD}:/srv/jekyll" -w /srv/jekyll `
  mcr.microsoft.com/devcontainers/jekyll:2-bullseye `
  bash -lc "bundle install && bundle exec jekyll serve --host 0.0.0.0 --port 4000"
```

## Publish it

### GitHub Pages (Actions)

1. Push this folder to the repo (private is fine on Pro/Team/Enterprise).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/pages-deploy.yml` builds
   and deploys automatically.

### Cloudflare Pages (free, private repo, unlimited bandwidth)

1. Push the repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build settings:
   - Build command: `bundle exec jekyll build`
   - Output directory: `_site`
   - Environment variable: `RUBY_VERSION = 3.2.2` (or commit a `.ruby-version`)
4. Deploy, then add your custom domain under **Custom domains**.

### Netlify (free, private repo)

Connect the repo and use:

- Build command: `bundle exec jekyll build`
- Publish directory: `_site`
- Environment variable: `RUBY_VERSION = 3.2.2`

Or build locally and drag `_site/` onto <https://app.netlify.com/drop>.

## Writing a post

Create `_posts/YYYY-MM-DD-slug.md`:

```yaml
---
title: My post
date: 2026-12-04 00:00:00 +0800
categories: [ctf]
tags: [writeups]
description: One-line summary.
image: assets/posts/my-folder/cover.png
---

Markdown goes here.
```

Images can live in `assets/posts/<folder>/` and be referenced as
`![alt](/assets/posts/<folder>/image.png)`.

## Editing the site

- **Name, email, links:** `_config.yml` → `author`
- **Site URL / domain:** `_config.yml` → `url`, and the `CNAME` file
- **Colors:** `assets/css/retro.css` → `:root` variables at the top
- **Home page text:** `_layouts/home.html`
- **Nav links:** `_includes/header.html`
- **Post contents sidebar:** generated automatically from the post's `#`, `##`,
  and `###` headings by `assets/js/retro.js`. A post needs at least two
  headings to show it. Styles live under "Table of contents" in
  `assets/css/retro.css`.

## Notes

- No external fonts or analytics. The JavaScript only sizes old `w="300"`
  images and builds the post contents list.
- Posts keep their original front matter and image paths, so existing URLs and
  images still work.
