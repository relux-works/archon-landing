# Haligward Landing & Live Specification Bridge (`haligward-landing`)

Public landing page for **[Haligward](https://github.com/relux-works/haligward)** (`haligward`, `haligward-pantheon`, `haligward-sanctuary`) paired with `axiloom-spec-sync` — an HMAC-verified out-of-process Bridge integration that queries Axiloom's `graph.snapshot` and `projects.export_config` APIs for Haligward and regenerates:

- `site/data/spec-graph.json` (interactive Live Specification Graph)
- `site/data/compiled-spec.md` (collapsible Full Compiled Specification Document)
- `site/data/config-example.json` (sanitized Live Config-as-Code Explorer)

## Ecosystem Repositories

- **Haligward Core (`haligward`):** [https://github.com/relux-works/haligward](https://github.com/relux-works/haligward)
- **Haligward Pantheon (`haligward-pantheon`):** [https://github.com/relux-works/haligward-pantheon](https://github.com/relux-works/haligward-pantheon)
- **Haligward Sanctuary (`haligward-sanctuary`):** [https://github.com/relux-works/haligward-sanctuary](https://github.com/relux-works/haligward-sanctuary)
- **Agentic Profiles (`agentic-profiles`):** [https://github.com/relux-works/agentic-profiles](https://github.com/relux-works/agentic-profiles)
- **Haligward Landing (`haligward-landing`):** [https://github.com/relux-works/haligward-landing](https://github.com/relux-works/haligward-landing)

## Shared UI Toolkit & Local Serving

- `site/app.js`, `site/styles.css` and `site/webkit/*` (zero-build ES modules + `webkit.css`) are synced from [`relux-ui-webkit`](https://github.com/relux-works/relux-ui-webkit) by `axiloom-spec-sync` (`--sync-assets=true`, the default). Do not edit them here; change the toolkit and re-sync.
- `site/haligward.css` and `site/haligward.js` contain landing-specific layout and the progressive native PTY / tmux comparison. They are not synchronized toolkit assets. Check the module with `node --check site/haligward.js`.
- `site/index.html` loads `./webkit/webkit.css` before `./styles.css`, followed by `./haligward.css`; it loads `./app.js` and `./haligward.js` as ES modules.
- `go.mod` resolves `github.com/relux-works/relux-ui-webkit` from the sibling checkout `../relux-ui-webkit`.
- `make docker-up` serves `./site` read-only at `http://127.0.0.1:8091` through a bind mount (`./site:/usr/share/nginx/html:ro`). On Colima the repository path must be listed under `mounts` in the VM profile (`~/.colima/<profile>/colima.yaml`); otherwise the container sees an empty directory and `/` returns 403.
