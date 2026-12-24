<div align="center">

<a href="https://devashishpm.github.io/pap-evolution/">
  <img src="./assets/hero-banner.png" alt="Poppy (PAP) Field Companion — Independent Product & Engineering Guide by Devashish Shrivastava" width="100%" />
</a>

<br />
<br />

[![Live Site](https://img.shields.io/badge/Live_Companion-devashishpm.github.io%2Fpap--evolution-225bff?style=for-the-badge&logo=githubpages&logoColor=white)](https://devashishpm.github.io/pap-evolution/)
[![Build Target](https://img.shields.io/badge/Build_Target-Poppy_1.0_Frozen-00482d?style=for-the-badge)](https://personalagentprotocol.org/docs/1.0/spec)
[![Active Draft](https://img.shields.io/badge/Draft_1.1-Commit_1dccb1c-feee7b?style=for-the-badge&labelColor=261a13)](https://github.com/personal-agent-protocol/personal-agent-protocol/commit/1dccb1c)
[![Design System](https://img.shields.io/badge/UI-Astryx_Butter_Tokens-261a13?style=for-the-badge)](#engineering--design-craft)
[![License: MIT](https://img.shields.io/badge/License-MIT-605f52?style=for-the-badge)](./LICENSE)

<p align="center">
  <strong>An independent product &amp; engineering companion to <a href="https://personalagentprotocol.org/">personalagentprotocol.org</a>.</strong><br />
  Stack decisions vs MCP, PACT, A2A &amp; UCP · Draft 1.1 breaking radar · 18 commit-pinned milestones with <em>Who Acts</em> &amp; <em>So What?</em> triage · Ecosystem reality check.
</p>

<p align="center">
  <a href="https://devashishpm.github.io/pap-evolution/"><strong>Open the Live Companion →</strong></a>
  &nbsp;·&nbsp;
  <a href="#why-this-companion-is-not-redundant-with-the-official-docs">Why This Companion</a>
  &nbsp;·&nbsp;
  <a href="#where-poppy-fits-in-the-agent-protocol-stack">Protocol Stack</a>
  &nbsp;·&nbsp;
  <a href="#interactive-highlights">Interactive Features</a>
  &nbsp;·&nbsp;
  <a href="#running-locally--updating-the-guide">Update Workflow</a>
  &nbsp;·&nbsp;
  <a href="https://devashish.site/">Author Portfolio</a>
</p>

</div>

---

## Live Preview

<div align="center">
  <a href="https://devashishpm.github.io/pap-evolution/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/preview-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="./assets/preview-light.png" />
      <img src="./assets/preview-light.png" alt="Poppy (PAP) Field Companion live web interface in Astryx Butter design" width="100%" />
    </picture>
  </a>
  <p><em>Adapts automatically to your GitHub color theme — styled with <strong>Astryx Butter</strong> semantic tokens, native CSS <code>light-dark()</code>, and an instant in-app theme switcher.</em></p>
</div>

---

## Why This Companion Is Not Redundant With the Official Docs

[`personalagentprotocol.org`](https://personalagentprotocol.org/) already has an authoritative 1.0 specification and an interactive Atlas/Manzanita order-return demo. Rather than rewriting the basics, this companion links directly to the official site for orientation and focuses exclusively on **what the official docs do not publish**:

- **Cross-protocol stack decisions** — an interactive decision helper (*We run an MCP server / CCaaS / Commerce / Personal Agent*) plus a side-by-side matrix separating **Poppy**, **MCP**, **PACT**, **A2A**, and **UCP**.
- **Draft 1.1 breaking radar & retirement clocks** — surfaces fail-closed §4.5 metadata errors, the **March 17, 2027** Mediated Sign-In retirement deadline, and uncertain-timeout rules before 1.1 freezes.
- **Commit-pinned triage (`Who acts` + `So what?`)** — every spec checkpoint links to exact upstream commit SHAs and diffs in [`personal-agent-protocol/personal-agent-protocol`](https://github.com/personal-agent-protocol/personal-agent-protocol), tagged by team (`Companies`, `Agent Builders`, `Watch Only`), impact (`Breaking`, `Additive`, `Guidance`), and engineering effort.
- **Independent reality check** — separates evidence-checked ecosystem signals (such as Five9 on the official design-partner list) from hype, and explicitly lists what Poppy leaves unsolved (lookalike-domain brand verification, cryptographic proof of human tap, voluntary `web.disabled` enforcement, and MCP state correlation).

---

## Where Poppy Fits in the Agent Protocol Stack

<div align="center">
  <img src="./assets/protocol-stack.png" alt="Architecture diagram in Astryx Butter styling showing how Poppy (PAP) connects a Customer Personal Agent to MCP, UCP, A2A, and PACT alongside four concrete adoption paths" width="100%" />
</div>

<br />

These protocols are **complementary layers**, not winner-take-all rivals:

| Protocol | Layer | What It Solves | Relationship to Poppy |
| :--- | :--- | :--- | :--- |
| **Poppy (PAP)** | Personal Agent ↔ Company | Discovery (`/.well-known/poppy.json`), cross-channel `Poppy-Session`, scoped customer sign-in, and revision-bound action approvals | **The front-door contract** wrapping a company's channels for personal agents |
| **MCP** | Agent ↔ Tool / Data Server | Standardizes how an LLM discovers and invokes tools, prompts, and resources | **Complementary** — `poppy.json` points agents to MCP servers and binds scoped DPoP/Bearer tokens |
| **UCP** | Commerce & Checkout | Structured shopping carts, product discovery, disclosures, and purchase checkout flows | **Extension (`UCP v1`)** — Poppy handles discovery & sign-in; UCP checkout review serves as purchase approval |
| **A2A** | Agent ↔ Agent Messaging | Cross-organization task delegation, streaming updates, and capability cards | **Adjacent** — Poppy defines its own lightweight conversation protocol rather than requiring A2A |
| **PACT** | Delegated Authority over A2A | Cryptographic identity, delegation chains, and signed delegated-response receipts | **Distinct layer** — operates over A2A; Poppy handles personal-agent ↔ company access and browser handoffs |

---

## Interactive Highlights

<div align="center">
  <a href="https://devashishpm.github.io/pap-evolution/#compare">
    <img src="./assets/preview-interactive.png" alt="Side-by-side preview of the Interactive Stack Decision Helper and the Commit-Pinned Change Timeline with Who-Acts and So-What triage" width="100%" />
  </a>
</div>

<br />

| Section | What You Can Do |
| :--- | :--- |
| **Compact Orientation Strip** | Get the 2-sentence TL;DR (`Session ≠ Account ≠ Approval`) and jump straight to the official 1.0 spec, interactive Atlas/Manzanita demo, or changelog. |
| **Stack Decision Helper & Matrix** | Pick your starting architecture (`MCP`, `Support / CCaaS`, `Commerce`, `Personal Agent`) to see what Poppy adds, what stays unchanged, your first step, and pitfalls. |
| **Draft 1.1 Breaking Radar** | Scan the 4 highest-impact upcoming changes and retirement clocks with jump links directly to their pinned upstream commits. |
| **Commit-Pinned Timeline** | Filter **18 verified checkpoints** by track (`Draft 1.1`, `Published 1.0`, `RFCs & Research`, `0.1–0.4 History`), **Who acts** (`Companies`, `Agent Builders`, `Watch Only`), 7 topics, or live search—each with a `So what?` callout and effort badge. |
| **Reality Check (Signals & Gaps)** | Review evidence-only adoption signals alongside four deliberate protocol gaps you must handle in product and security engineering. |
| **Baseline Reference & Quiz** | Cross-reference official `versions.json` dates, all **6 Published 1.0 extensions**, and test your intuition against **4 real implementer traps**. |

---

## Protocol Evolution at a Glance

```mermaid
flowchart LR
    v01["v0.1 Draft<br/>Oct 9, 2026<br/>Discovery, OAuth, Ops v1"]
    v02["v0.2 Frozen<br/>Oct 24, 2026<br/>Anon Sessions & Security"]
    v03["v0.3 Pivot<br/>Nov 4, 2026<br/>Company Scopes & Ops v2"]
    v04["v0.4 RC<br/>Nov 10, 2026<br/>Ops v3 & Browser Control"]
    v10["Published 1.0<br/>Nov 14, 2026<br/>Frozen Build Target"]
    v11["Draft 1.1 Active<br/>Dec 24, 2026 · 1dccb1c<br/>Feedback §3.5, OTPs, Retries"]
    rfc["Standalone RFCs<br/>Dec 15, 2026 · 7d4f6f5<br/>Assertion Sign-In"]

    v01 --> v02 --> v03 --> v04 --> v10 --> v11
    v10 -. Separate Track .-> rfc

    style v10 fill:#225bff,stroke:#203a6c,color:#ffffff,stroke-width:2px
    style v11 fill:#feee7b,stroke:#d6c957,color:#1d1c11,stroke-width:2px
    style rfc fill:#f2daff,stroke:#ddb9f6,color:#52237b,stroke-width:1.5px
```

---

## Engineering & Design Craft

This site is intentionally built as a **zero-dependency, single-data-file web application** — fast to load, effortless to audit, and trivial to maintain:

- **Zero build step & zero runtime dependencies** — pure semantic HTML5, modern CSS, and vanilla ES6 JavaScript deployed directly via GitHub Pages.
- **Astryx Butter design tokens (MIT)** — ports the light/dark semantic palette (`#fdfbe4` / `#261a13` surfaces, `#225bff` / `#fdee8c` accents, categorical pastel badges), radii, elevation, motion timings, and `Outfit` + `Sarina` + `JetBrains Mono` typography to plain CSS custom properties.
- **Single source of truth** — orientation links, stack scenarios, breaking radar, ecosystem signals/gaps, 6 version rows, 18 commit-pinned checkpoints, and 4 quiz scenarios all live in [`data/timeline.json`](./data/timeline.json).
- **Accessible & responsive** — native CSS `light-dark()` with `:has()` theme switching, WAI-ARIA keyboard-navigable tabs (`ArrowLeft`/`ArrowRight`/`Home`/`End`), container-query responsive tables, and Forced Colors Mode support.

```text
pap-evolution/
├── index.html          # Semantic layout, Open Graph metadata & theme bootstrap
├── styles.css          # Astryx Butter token system with native light-dark()
├── app.js              # Decision tabs, Who-Acts/track/topic filters, accordion & quiz
├── data/
│   └── timeline.json   # Single source of truth (18 commits, 4 stack paths, radar, gaps, quiz)
├── assets/             # Astryx Butter hero banner, OG card, architecture visual & previews
├── CONTRIBUTING.md     # How to propose new upstream commits, RFCs & quiz traps
└── LICENSE             # MIT License
```

---

## Running Locally & Updating the Guide

### Preview Locally

Clone the repository and serve it with any static server (no `npm install` required):

```bash
git clone https://github.com/devashishPM/pap-evolution.git
cd pap-evolution
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### Syncing New Upstream Commits

1. Compare [`personal-agent-protocol/personal-agent-protocol`](https://github.com/personal-agent-protocol/personal-agent-protocol) against `meta.upstreamHead` in [`data/timeline.json`](./data/timeline.json).
2. When a verified spec, draft, or RFC change lands, prepend a new entry to `entries` (with `audience`, `impact`, `effort`, and `implication`) and update `meta.lastChecked`, `meta.lastCheckedLabel`, `meta.upstreamHead`, and `meta.upstreamHeadUrl`.
3. Validate JSON before committing:
   ```bash
   jq empty data/timeline.json
   ```
4. Push to `main` — GitHub Pages publishes automatically.

Contributions, corrections, and upstream spec pointers are always welcome — see [`CONTRIBUTING.md`](./CONTRIBUTING.md) or [open a spec update issue](https://github.com/devashishPM/pap-evolution/issues/new?template=spec-update.md).

---

## About the Author

Built and maintained by **[Devashish Shrivastava](https://devashish.site/)** — Enterprise AI Product Leader.

I lead product strategy, pricing, and launch for enterprise AI agents at **Level AI** (orchestrating 10+ specialist agents across a unified interface and previously owning evaluation and launch decisions for 7 in-house fine-tuned language models). Previously at **Contify**, I scaled the Product Management team from 1 to 7 and launched Athena's AI assistant to 85% customer adoption.

<p>
  <a href="https://devashish.site/"><img src="https://img.shields.io/badge/Portfolio-devashish.site-225bff?style=flat-square" alt="Portfolio" /></a>
  <a href="https://github.com/devashishPM"><img src="https://img.shields.io/badge/GitHub-@devashishPM-261a13?style=flat-square&logo=github" alt="GitHub" /></a>
</p>

---

> **Disclaimer:** This repository contains independent engineering and product notes curated for the community. It is not an official Personal Agent Protocol (Poppy) publication or conformance claim. Always verify normative requirements against the [official specification](https://personalagentprotocol.org/docs/1.0/spec).
