# Agent instructions for Haligward Landing

Public landing site and spec-sync bridge for **Haligward** (`relux-works/haligward`, `relux-works/haligward-pantheon`, `relux-works/haligward-sanctuary`).

This repository is public. Everything committed here, including static site data, tools, and documentation, is visible to anyone.

## Structure

- `site/` — static HTML/CSS/JS landing site and sanitized specification artifacts (`site/data/`).
- `tools/spec-sync/` — HMAC-verified Go bridge for syncing sanitized snapshots from Axiloom (`go test -race -count=1 ./...`).
- `docs/` — public branding, architecture, and SEO notes.

## Workflow (Axiloom)

- Project tracking (`knowledge`, `taskboard`, `release`) lives in **Axiloom** (local workspace binding in gitignored `.axiloom.json`).
- Verify Go changes with `go vet ./...` and `go test -race -count=1 ./...`, and JS changes with `node --check site/app.js`.
- Never commit `.axiloom.json`, build binaries (`bin/`), or local workspace state.

## Rules

- Never commit secrets, HMAC keys, credentials, personal paths or addresses, or private operator data.
- Keep all exported specifications and configuration examples sanitized before publishing to `site/data/`.
