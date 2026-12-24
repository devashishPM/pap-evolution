<div align="center">

<a href="https://devashishpm.github.io/pap-evolution/">
  <img src="./assets/hero-banner.png" alt="Poppy (PAP) Evolution Guide — Personal Agent Protocol Field Guide by Devashish Shrivastava" width="100%" />
</a>

<br />
<br />

[![Live Site](https://img.shields.io/badge/Live_Guide-devashishpm.github.io%2Fpap--evolution-0f5e59?style=for-the-badge&logo=githubpages&logoColor=white)](https://devashishpm.github.io/pap-evolution/)
[![Build Target](https://img.shields.io/badge/Build_Target-Poppy_1.0_Frozen-1a6b3d?style=for-the-badge)](https://personalagentprotocol.org/docs/1.0/spec)
[![Active Draft](https://img.shields.io/badge/Draft_1.1-Commit_1dccb1c-9a5308?style=for-the-badge)](https://github.com/personal-agent-protocol/personal-agent-protocol/commit/1dccb1c)
[![Zero Dependencies](https://img.shields.io/badge/Stack-Zero_Dependencies-1b4f8c?style=for-the-badge)](#engineering--design-craft)
[![License: MIT](https://img.shields.io/badge/License-MIT-57534a?style=for-the-badge)](./LICENSE)

<p align="center">
  <strong>An independent product &amp; engineering field guide to the Personal Agent Protocol (Poppy).</strong><br />
  Plain-English architecture · Honest comparisons with MCP, PACT, A2A &amp; UCP · Every spec milestone pinned to exact upstream commits.
</p>

<p align="center">
  <a href="https://devashishpm.github.io/pap-evolution/"><strong>Explore the Live Guide →</strong></a>
  &nbsp;·&nbsp;
  <a href="#where-poppy-fits-in-the-agent-protocol-stack">Protocol Stack</a>
  &nbsp;·&nbsp;
  <a href="#interactive-highlights">Interactive Features</a>
  &nbsp;·&nbsp;
  <a href="#updating-the-guide">Update Workflow</a>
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
      <img src="./assets/preview-light.png" alt="Poppy (PAP) Evolution Guide live web interface" width="100%" />
    </picture>
  </a>
  <p><em>Adapts automatically to your GitHub color theme — built with native CSS <code>light-dark()</code> tokens and an instant in-app theme switcher.</em></p>
</div>

---

## Why I Built This

Agent protocols are evolving faster than most product and engineering teams can track. Between **Poppy (PAP)**, **MCP**, **A2A**, **PACT**, and **UCP**, it is easy to conflate complementary layers—or miss subtle specification changes that quietly break production integrations.

Having spent the last decade building and scaling enterprise AI products and multi-agent platforms, I created this field guide to bridge the gap between raw specification diffs and real-world product decisions:

- **Translate protocol mechanics into plain English** so product leaders and engineers share the same mental model (`Session ≠ Account ≠ Approval`, `timeout ≠ failure`, `poppy.json ≠ verified brand`).
- **Separate what is frozen from what is still moving** — clearly distinguishing **Published 1.0** (the authoritative build target) from **Draft 1.1** and standalone **RFCs**.
- **Pin every claim to verifiable evidence** — every timeline checkpoint links directly to exact upstream commits and diffs in [`personal-agent-protocol/personal-agent-protocol`](https://github.com/personal-agent-protocol/personal-agent-protocol).

---

## Where Poppy Fits in the Agent Protocol Stack

<div align="center">
  <img src="./assets/protocol-stack.png" alt="Architecture diagram showing how Poppy (PAP) connects a Customer Personal Agent to MCP, UCP, A2A, and PACT alongside the 4-step customer journey" width="100%" />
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
  <a href="https://devashishpm.github.io/pap-evolution/#timeline">
    <img src="./assets/preview-interactive.png" alt="Side-by-side preview of the Commit-Pinned Change Timeline with live filters and the 4-scenario Implementer Mental-Model Quiz" width="100%" />
  </a>
</div>

<br />

| Section | What You Can Do |
| :--- | :--- |
| **Plain-English Primer** | Understand Poppy's 4 architectural pillars and trace a real customer order-return journey from `Discover` to `Approve & Verify`. |
| **Protocol Stack Matrix** | Compare Poppy, MCP, PACT, A2A, and UCP side-by-side across scope, non-goals, and integration boundaries. |
| **Published 1.0 Extensions** | Review all **6 versioned extensions** (`Operations v3`, `Browser Control v1`, `UCP v1`, `Disclosures v1`, `Links v1`, and transitional `Mediated Sign-In v1`). |
| **Commit-Pinned Timeline** | Filter **18 verified checkpoints** by track (`Draft 1.1`, `Published 1.0`, `RFCs & Research`, `0.1–0.4 History`), filter by 7 technical topics, or instant-search headers and commit SHAs. |
| **Version Registry** | Cross-reference official snapshot dates, contract milestones, and frozen spec links across `0.1` through `1.1`. |
| **Mental-Model Quiz** | Pressure-test your understanding against **4 real implementer traps** (uncertain timeouts, session-free implementation feedback, UCP scope carry-forward, and `approval_declined` handling). |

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

    style v10 fill:#0f5e59,stroke:#0b4642,color:#ffffff,stroke-width:2px
    style v11 fill:#fdf3e4,stroke:#9a5308,color:#1a1917,stroke-width:2px
    style rfc fill:#eaf2fc,stroke:#1b4f8c,color:#1a1917,stroke-width:1.5px
```

---

## Engineering & Design Craft

This site is intentionally built as a **zero-dependency, single-data-file web application** — fast to load, effortless to audit, and trivial to maintain:

- **Zero build step & zero runtime dependencies** — pure semantic HTML5, modern CSS, and vanilla ES6 JavaScript deployed directly via GitHub Pages.
- **Single source of truth** — every primer card, comparison row, extension, version row, commit-pinned checkpoint, and quiz scenario lives in [`data/timeline.json`](./data/timeline.json).
- **Modern native theming** — uses CSS `light-dark()` with `:has()` and a persisted two-state override so dark and light modes render with zero flash of unstyled content.
- **Editorial typography & accessibility** — pairs `Newsreader`, `Inter`, and `JetBrains Mono` with keyboard-focusable scrollable tables, ARIA live regions, and skip links.

```text
pap-evolution/
├── index.html          # Semantic layout, Open Graph metadata & theme bootstrap
├── styles.css          # Editorial design system with native light-dark() tokens
├── app.js              # Interactive filters, live search, accordion & quiz engine
├── data/
│   └── timeline.json   # Single source of truth (18 checkpoints, 6 versions, 4 quizzes)
├── assets/             # Hero banner, OG social card, architecture visual & screenshots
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
2. When a verified spec, draft, or RFC change lands, prepend a new entry to `entries` and update `meta.lastChecked`, `meta.lastCheckedLabel`, `meta.upstreamHead`, and `meta.upstreamHeadUrl`.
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
  <a href="https://devashish.site/"><img src="https://img.shields.io/badge/Portfolio-devashish.site-0f5e59?style=flat-square" alt="Portfolio" /></a>
  <a href="https://github.com/devashishPM"><img src="https://img.shields.io/badge/GitHub-@devashishPM-1a1917?style=flat-square&logo=github" alt="GitHub" /></a>
</p>

---

> **Disclaimer:** This repository contains independent engineering and product notes curated for the community. It is not an official Personal Agent Protocol (Poppy) publication or conformance claim. Always verify normative requirements against the [official specification](https://personalagentprotocol.org/docs/1.0/spec).
