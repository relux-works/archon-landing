# Haligward — Unified Compiled Specification

- **Project ID:** `proj_l55wt34i7pombcantpkdyridpy`
- **Journal Sequence (`as_of_seq`):** `#213`
- **Generated At:** `2026-11-27T17:16:09Z`
- **Total Epistemic Nodes:** `12` (`14` support edges)

## Table of Contents

- **1. Root Axioms (Foundational Invariants)**
  - [`AXIOM-261126-39atr4` — Curator Protocol & Agent Environment Manager Foundation](#axiom-261126-39atr4)
- **2. Normative Specifications (RFC 2119 / RFC 8174)**
  - [`SPEC-001` — SPEC-2: Kimi Code CLI (kimi_code) end-to-end support across curator, curator-runtimes, and curator-agent-launcher](#spec-001)
  - [`SPEC-002` — SPEC-3: Unified 3-Facet Agent Runtime Plugins (ManagedHome, Launch, SessionDriver) in curator-runtimes](#spec-002)
  - [`SPEC-003` — SPEC-004: Curator RSI — Same-Repo Relative Requires, Two-Level Skill File Filtering, Profile Install --replace/Sync, SkillCheck Guards, and Native Curator Run](#spec-003)
  - [`SPEC-004` — SPEC-01: Context Manifests, Same-Repo Relative Composition & Deterministic Closure Graph (AR-CTX-001..008)](#spec-004)
  - [`SPEC-005` — SPEC-02: Skill Packaging, Two-Level Include/Exclude Filtering & 4 Production Security Guards (AR-SKIL-001..010)](#spec-005)
  - [`SPEC-006` — SPEC-03: Managed-Home Isolation, Credential Passthrough & Environment Resolution (AR-ENV-001..009)](#spec-006)
  - [`SPEC-007` — SPEC-04: 3-Facet Modular Agent Plugins in haligward-pantheon & Native In-Process Launch (AR-PANT-001..007)](#spec-007)
  - [`SPEC-261126-4xqg5h` — SPEC-1: curator-runtimes fork, config-driven models/reasonings, and Antigravity E2E launch](#spec-261126-4xqg5h)
- **4. SSOT Machine-Readable Registries & Schemas**
  - [`REG-001` — REG-001: Haligward Manifest Schemas (agent-context v1..5, agent-skill v1..9), Diagnostic Codes & Capability Matrix](#reg-001)
- **5. Executable Conformance Suites & Vector Matrices**
  - [`CONF-001` — CONF-001: Haligward Security, Boundary, Skill-Integrity & Race-Enabled Conformance Suite](#conf-001)
- **6. Architectural Decision Records & RFCs**
  - [`ADR-261126-8suw22` — ADR-1: Semver release ranges, unified agy policy + --effort, and catalog.toml wiring](#adr-261126-8suw22)

---

## 1. Root Axioms (Foundational Invariants)

### `AXIOM-261126-39atr4` — Curator Protocol & Agent Environment Manager Foundation

- **Type:** `axiom` · **State:** `accepted` · **Support:** `supported` · **Depth:** `0` · **Revision:** `rev_qwfzvztcgu7mrn4jpeqoq2h2nu`
- **Supports Downstream:** `SPEC-261126-4xqg5h`, `SPEC-001`, `SPEC-003`, `SPEC-004`, `SPEC-005`, `SPEC-006`, `SPEC-007`, `SPEC-002`

Root epistemic anchor for Curator (relux-works/curator) and related specs/CIPs. Curator is the single owner of agent profiles, managed homes, skills, MCP configuration, directory trust, and session snapshots.

---

## 2. Normative Specifications (RFC 2119 / RFC 8174)

### `SPEC-001` — SPEC-2: Kimi Code CLI (kimi_code) end-to-end support across curator, curator-runtimes, and curator-agent-launcher

- **Type:** `spec` · **State:** `accepted` · **Support:** `supported` · **Depth:** `1` · **Revision:** `rev_cl47n3n6ql642wsodkv47524ve`
- **Grounded On Premises:** `AXIOM-261126-39atr4`
- **Pinned Operational Work:** `DELIV-001` (release/staged), `DELIV-002` (release/staged), `DELIV-003` (release/staged), `EPIC-001` (taskboard/shipped)

Add full plugin-oriented support for MoonshotAI Kimi Code CLI (verified on kimi 2.8.1) across all three repos:
1. curator-runtimes:
   - Upgrade pkg/agentic/systems/kimi release capability to semver range >=2.6.3,<3.0.0 (covering live kimi 2.8.1) with yolo (--yolo) support.
   - Add pkg/vendorplugin/vendors/moonshot vendor plugin (kimi-for-coding, kimi-k2.5, kimi-k2-thinking) so Moonshot models work out of the box and can be freely extended via ~/.curator/catalog.toml under [vendors.moonshot.models.*].
   - Support CuratorContext (v2/v3/v4 env-transport fragment) on kimi system plugin (KIMI_CODE_HOME).
2. curator:
   - Add internal/harness/kimi_code managed-home adapter (canonical id kimi_code, alias kimi, env transport KIMI_CODE_HOME, default ~/.kimi-code, root AGENTS.md, skills/, mcp.json mcpServers-json, credentials.json passthrough, verified release 2.8.1).
   - Extend harnessapi.ManagedHomeSpec with EnvVar so env-transport managed adapters register cleanly through harnessregistry.
3. curator-agent-launcher:
   - Map kimi_code (alias kimi) -> system kimi, register kimi system + moonshot vendor + kimi runtime, support ~/.curator/catalog.toml overrides, and verify live E2E launch against real kimi 2.8.1.

---

### `SPEC-002` — SPEC-3: Unified 3-Facet Agent Runtime Plugins (ManagedHome, Launch, SessionDriver) in curator-runtimes

- **Type:** `spec` · **State:** `accepted` · **Support:** `supported` · **Depth:** `1` · **Revision:** `rev_e2ajrf4yaztodhb53xmx5gzheq`
- **Grounded On Premises:** `AXIOM-261126-39atr4`
- **Pinned Operational Work:** `STORY-007` (taskboard/accepted)

Consolidate all vendor-agent specifics into curator-runtimes so each agent plugin (pkg/agentic/systems/*) exposes 3 composable facets: (1) ManagedHome / Harness Layout facet (pkg/harnessapi + per-system ManagedHomeSpec & Adapter migrated from curator/internal/harness* so curator imports curator-runtimes), (2) Launch / Capabilities / ModelCatalog facet (existing pkg/agentic.System with canonical IDs + aliases like claude/claude_code, codex/codex_cli, agy/antigravity, kimi/kimi_code, gemini, opencode, cursor, windsurf, pi, qwen, muse), and (3) SessionDriver facet (pkg/sessiondriver migrated from curator-session-host/internal/adapterprotocol + codexadapter + claude stream-json so curator-session-host imports curator-runtimes).

---

### `SPEC-003` — SPEC-004: Curator RSI — Same-Repo Relative Requires, Two-Level Skill File Filtering, Profile Install --replace/Sync, SkillCheck Guards, and Native Curator Run

- **Type:** `spec` · **State:** `accepted` · **Support:** `supported` · **Depth:** `1` · **Revision:** `rev_angayq5vnmpvssn7g6wpnqjp7e`
- **Grounded On Premises:** `AXIOM-261126-39atr4`
- **Pinned Operational Work:** `STORY-012` (taskboard/accepted)

## 1. Abstract & Scope
This specification defines the Curator RSI improvements across relux-works/curator and relux-works/agentic-profiles: same-repo relative directory requirement inheritance, two-level skill file filtering (include/exclude globs in agent-skill.json and requires.skills), idempotent profile install --replace --resolve and profile sync [<name>|--all], semver tool release compatibility and skillcheck production guards, and native curator run fallback via curator-runtimes.

## 2. Terminology & Normative Invariants
- A directory-addressed requirement in requires.contexts, requires.skills, or requires.mcp that omits git and revision/tag/range (or specifies self) MUST inherit the enclosing package git source and resolved commit SHA.
- Skill file selection MUST support ** recursive globs and merge producer agent-skill.json files with consumer requires.skills.<name> files.
- internal/skillcheck MUST enforce broken relative reference checks, SKILL.md context size budgets (8 KB warning / 24 KB error), hidden Unicode & secret scanning, and script executable/shebang checks without requiring shell-shim boilerplate prose.

## 3. State Machine & Data Model
- Profile install with --replace (--force) transitions an existing named profile lock in-place and with --resolve repairs bound managed homes.
- Profile sync [<name>|--all] advances commit-pinned git profiles to remote HEAD (or --revision), updates locks, and repairs bound managed homes.

## 4. Protocol / Wire / CLI / Config Contract
- agent-context.json schema >= 2 accepts files / include / exclude on requires.skills.<name> and same-repo directory-only entries across requires.contexts, requires.skills, and requires.mcp.
- agent-skill.json schema >= 2 accepts files: {include, exclude} and top-level include / exclude.
- curator run <env-id> falls back to in-process envprofile.Resolve + curator-runtimes fragment decoding when no external curator-run binary is installed.

## 5. Security & Access Control Considerations
- Hidden bidi/zero-width/tag Unicode characters and hardcoded private keys or API tokens in materialized skill files MUST fail skillcheck with error severity.
- Hard runtime/build root exclusions and path-traversal guards remain enforced on all producer and consumer file selections.

## 6. Verification & Conformance Matrix
- Verified by unit and -race suites across internal/contextpkg, internal/contextresolve, internal/whitelist, internal/skillspec, internal/skillcheck, internal/codexskillcheck, internal/envregistry, internal/envprofile, internal/harnessboundary, and cmd/curator.

---

### `SPEC-004` — SPEC-01: Context Manifests, Same-Repo Relative Composition & Deterministic Closure Graph (AR-CTX-001..008)

- **Type:** `spec` · **State:** `accepted` · **Support:** `supported` · **Depth:** `1` · **Revision:** `rev_pq5r2tycztxi3653qifdr5qroi`
- **Grounded On Premises:** `AXIOM-261126-39atr4`
- **Supports Downstream:** `REG-001`

## 1. Abstract, Scope & Non-Goals
Governs agent-context.json (schemas 1..5), deterministic weight-ordered DAG closure resolution, and same-repo relative directory inheritance.
## 2. Normative Rule Inventory (decided)
- AR-CTX-001 (decided): A root or layer manifest MUST declare schema_version, name, version, context.modules, and requires.{contexts,skills,mcp}.
- AR-CTX-002 (decided): Same-Repo Relative Resolution — when a requirement in requires.{contexts,skills,mcp} specifies directory and omits git/revision/tag/range, Haligward MUST inherit the parent package git source URL and resolved 40-character commit SHA.
- AR-CTX-003 (decided): Precedence & Lock — composed context modules MUST be ordered by weight (winner=higher-weight, placement=winner-last) and bound to a canonical SHA-256 lock digest.
## 3. Maturity: live-verified.

---

### `SPEC-005` — SPEC-02: Skill Packaging, Two-Level Include/Exclude Filtering & 4 Production Security Guards (AR-SKIL-001..010)

- **Type:** `spec` · **State:** `accepted` · **Support:** `supported` · **Depth:** `1` · **Revision:** `rev_aab3gfozxwa6577ilpc332wu5q`
- **Grounded On Premises:** `AXIOM-261126-39atr4`
- **Supports Downstream:** `REG-001`, `CONF-001`

## 1. Abstract & Scope
Governs agent-skill.json (schemas 1..9), two-level file selection (producer agent-skill.json files.{include,exclude} merged with consumer requires.skills.<name>.files.{include,exclude} supporting ** globs), and static skillcheck security/budget validation.
## 2. Normative Rule Inventory (decided)
- AR-SKIL-001 (decided): Materialization MUST copy only effective ContextFiles after intersecting producer and consumer include/exclude globs.
- AR-SKIL-002 (decided): Broken Relative Reference Guard (skill.broken_relative_reference) — every relative link or path in SKILL.md MUST resolve to an included file in ContextFiles.
- AR-SKIL-003 (decided): Context Budget Guard — SKILL.md > 8 KiB emits skill.skill_md_size_warning; > 24 KiB fails with skill.skill_md_size_exceeded.
- AR-SKIL-004 (decided): Prompt-Injection & Secret Scanner — any bidi/zero-width/tag Unicode character fails with skill.hidden_unicode_injection; hardcoded private keys or API tokens fail with skill.secret_detected.
- AR-SKIL-005 (decided): Script Shebang & Executable Bit — scripts under scripts/ MUST carry a #! shebang and 0111 executable bit.
## 3. Maturity: live-verified.

---

### `SPEC-006` — SPEC-03: Managed-Home Isolation, Credential Passthrough & Environment Resolution (AR-ENV-001..009)

- **Type:** `spec` · **State:** `accepted` · **Support:** `supported` · **Depth:** `1` · **Revision:** `rev_hrsah5e43mnbucvjwyxavhno6e`
- **Grounded On Premises:** `AXIOM-261126-39atr4`
- **Supports Downstream:** `CONF-001`

## 1. Abstract & Scope
Governs isolated per-profile managed homes (~/.haligward/environments/<profile>/<harness>), atomic staging, credential symlink/file passthrough, MCP config projection, and one-command profile sync.
## 2. Normative Rule Inventory (decided)
- AR-ENV-001 (decided): Environment resolution MUST materialize root context (CLAUDE.md/GEMINI.md/AGENTS.md), filtered skills, and MCP declarations atomically without leaking forbidden credential env vars into MCP processes.
- AR-ENV-002 (decided): Directory-level credential symlink passthrough MUST be used for harnesses that refresh OAuth tokens via atomic temp-file rename (e.g. Kimi Code credentials/).
- AR-ENV-003 (decided): haligward profile install --replace --resolve and haligward profile sync MUST atomically update profile locks and re-resolve all bound environments in one invocation.
## 3. Maturity: live-verified.

---

### `SPEC-007` — SPEC-04: 3-Facet Modular Agent Plugins in haligward-pantheon & Native In-Process Launch (AR-PANT-001..007)

- **Type:** `spec` · **State:** `accepted` · **Support:** `supported` · **Depth:** `1` · **Revision:** `rev_si3vplratepm6b63bk7ywr6sr4`
- **Grounded On Premises:** `AXIOM-261126-39atr4`
- **Supports Downstream:** `CONF-001`

## 1. Abstract & Scope
Consolidates all vendor-agent specifics (claude, codex, agy, kimi, gemini, cursor, windsurf, opencode, pi, qwen, muse) into modular plugins in haligward-pantheon exposing 3 facets: ManagedHome/HarnessAPI, System/Launch/ModelCatalog, and SessionDriver.
## 2. Normative Rule Inventory (decided)
- AR-PANT-001 (decided): Every agent plugin MUST live in haligward-pantheon/pkg/agentic/systems/<agent> and own its ManagedHomeSpec, CLI launch/permission mapping (safe/standard/yolo), semver release range capability, and wire SessionDriver.
- AR-PANT-002 (decided): haligward run MUST execute launches in-process via haligward-pantheon without external launcher binary dependencies.
## 3. Maturity: live-verified.

---

### `SPEC-261126-4xqg5h` — SPEC-1: curator-runtimes fork, config-driven models/reasonings, and Antigravity E2E launch

- **Type:** `spec` · **State:** `accepted` · **Support:** `supported` · **Depth:** `1` · **Revision:** `rev_hjnp7cvt5xo5c5qnbsna7zowna`
- **Grounded On Premises:** `AXIOM-261126-39atr4`
- **Supports Downstream:** `ADR-261126-8suw22`
- **Pinned Operational Work:** `DELIVERABLE-261126-9ribhl` (release/staged), `DELIVERABLE-261126-n27ccv` (release/staged), `DELIVERABLE-261126-tbdj71` (release/staged), `DELIVERABLE-261126-zqwyfn` (release/staged), `EPIC-261126-x4soqv` (taskboard/shipped)

1. Fork relux-works/skill-agents-management to relux-works/curator-runtimes (module github.com/relux-works/curator-runtimes), drop legacy .task-board/, bind to Curator Axiloom project.
2. Support lightweight config-driven declaration of available harnesses, models, and reasoning levels (runtimes.toml / models.toml) without needing hardcoded vendor-table edits for new models or reasoning levels.
3. End-to-end Antigravity (agy) launch with Gemini 4 Neon (xhigh) across curator, curator-runtimes, and curator-agent-launcher (curator-run): remove brittle exact-patch 1.5.16 refusal blocking agy 1.5.18+, support --model and --effort, wire curator-agent-launcher onto curator-runtimes, and verify live curator run launch.

---

## 4. SSOT Machine-Readable Registries & Schemas

### `REG-001` — REG-001: Haligward Manifest Schemas (agent-context v1..5, agent-skill v1..9), Diagnostic Codes & Capability Matrix

- **Type:** `registry` · **State:** `accepted` · **Support:** `supported` · **Depth:** `2` · **Revision:** `rev_mlful5xmthz6jqb6j33jg44zfi`
- **Grounded On Premises:** `SPEC-004`, `SPEC-005`

Authoritative schema and diagnostic registry for Haligward profiles, skills, capabilities (network, filesystem, exec, secrets, env_read), and CCJ-1 content-addressed skill integrity (curator.skill-integrity/1).

---

## 5. Executable Conformance Suites & Vector Matrices

### `CONF-001` — CONF-001: Haligward Security, Boundary, Skill-Integrity & Race-Enabled Conformance Suite

- **Type:** `conformance` · **State:** `accepted` · **Support:** `supported` · **Depth:** `2` · **Revision:** `rev_jeqsxbqi5gu625uh6pji5o5mmm`
- **Grounded On Premises:** `SPEC-005`, `SPEC-006`, `SPEC-007`

Verification suite covering contextpkg, contextresolve, whitelist ** glob filtering, skillcheck 4 production guards (broken references, 8KB/24KB budgets, hidden Unicode/secret injection, script +x/shebang), skillintegrity SHA-256 verification, and harnessboundary pure-import checks.

---

## 6. Architectural Decision Records & RFCs

### `ADR-261126-8suw22` — ADR-1: Semver release ranges, unified agy policy + --effort, and catalog.toml wiring

- **Type:** `adr` · **State:** `accepted` · **Support:** `supported` · **Depth:** `2` · **Revision:** `rev_v4utkkg6byjnnh7umfksfgqtm4`
- **Grounded On Premises:** `SPEC-261126-4xqg5h`

Code inspection of curator-runtimes and curator-agent-launcher found three root gaps:
1. ReleaseCapability in pkg/agentic/system.go only checks exact string equality, breaking yolo and managed launches on every patch release (e.g. agy 1.5.16 -> 1.5.18). Fix: extend ReleaseCapability with optional MinRelease / MaxReleaseExclusive semver bounds (backward-compatible with exact Release rows), and remove duplicated release checks in agy/args.go so agy/policy.go is the single source of truth (supporting 1.5.16 <= v < 2.0.0).
2. agy 1.5.18 supports --effort (low|medium|high|xhigh|max) alongside per-effort model IDs (gemini-4-neon-xhigh). Upgrade agy Capabilities.EffortTransport to EffortTransportArgv and emit --effort when req.Effort is non-empty (leaving effort-none rows like gemini-4-neon-xhigh unchanged).
3. runtimecatalog.LoadModelCatalog (~/.curator/catalog.toml) already exists in curator-runtimes for lightweight config-driven models/reasonings, but curator-agent-launcher never loads or applies it when constructing the vendor registry. Wire LoadModelCatalog + Apply into curator-agent-launcher.

---

