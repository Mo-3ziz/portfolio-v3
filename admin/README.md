# Editing the site (CMS)

The site reads everything from `content/*.json`. The CMS at `/admin/` edits those files and commits them to this repo.

## What is already done
- Content split into `content/settings.json`, `projects.json`, `services.json`, `testimonials.json`, `skills.json`.
- `/admin/` runs Decap CMS (open source, free, no subscription) pointed at this repo.
- Adding a project, service, testimonial or tool is a form, not code.

## The one step that needs you
Decap signs in with GitHub through an OAuth proxy. Pick one:

1. **Netlify OAuth (fastest, free):** create a free Netlify account, add this GitHub repo as a site (no deploy needed), then in Netlify → *Site settings → Access control → OAuth* register a GitHub OAuth app. Decap's `base_url: https://api.netlify.com` in `config.yml` is already set for this.
2. **Self-hosted proxy:** deploy `vencax/netlify-cms-github-oauth-provider` (or `decap-proxy`) anywhere free and set `base_url` to its URL.

Then open `https://mo-3ziz.github.io/portfolio-v3/admin/`, sign in with GitHub, and edit.

## Without the CMS
Editing the JSON files directly on GitHub works the same — every field in `content/` is plain text.
