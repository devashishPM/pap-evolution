# Contributing to Poppy (PAP) Evolution Guide

Thank you for helping keep this field guide accurate, verifiable, and genuinely useful for product leaders and engineers building with the Personal Agent Protocol (Poppy).

## Ways to Contribute

1. **Flag a new upstream commit or RFC** — [open a Spec Update issue](https://github.com/devashishPM/pap-evolution/issues/new?template=spec-update.md) with the commit SHA or RFC link.
2. **Submit a timeline checkpoint PR** — add a verified entry directly to [`data/timeline.json`](./data/timeline.json).
3. **Improve protocol comparisons or quiz scenarios** — propose clarifications where real-world implementers commonly stumble.
4. **Fix typos, broken links, or accessibility issues** in [`index.html`](./index.html), [`styles.css`](./styles.css), or [`app.js`](./app.js).

## Editorial Standards

To keep this guide trustworthy, every contribution should follow four rules:

- **Pin to primary sources:** Every timeline entry must link to an exact commit SHA, commit comparison diff, or official document in [`personal-agent-protocol/personal-agent-protocol`](https://github.com/personal-agent-protocol/personal-agent-protocol).
- **Keep tracks distinct:** Never conflate frozen **Published 1.0** requirements with moving **Draft 1.1** changes or standalone **RFCs**.
- **Translate into practical impact:** Include a concise `implication` explaining what product or engineering teams should actually change or watch out for.
- **Stay zero-dependency:** Keep the frontend in plain semantic HTML, CSS, and vanilla JavaScript with no build toolchain required.

## Adding an Entry to `data/timeline.json`

Prepend new checkpoints to the top of the `entries` array (newest first):

```json
{
  "id": "mmmdd-short-slug",
  "date": "YYYY-MM-DD",
  "dateLabel": "Mon DD, YYYY",
  "title": "Concise, concrete headline describing what changed",
  "track": "draft-1.1",
  "trackLabel": "Draft 1.1",
  "tags": ["discovery", "security"],
  "commit": "abc1234",
  "commitUrl": "https://github.com/personal-agent-protocol/personal-agent-protocol/commit/abc1234",
  "summary": "One-sentence factual summary grounded in the upstream diff.",
  "points": [
    "Key technical detail 1.",
    "Key technical detail 2."
  ],
  "implication": "Concrete product or engineering takeaway for implementers.",
  "links": [
    { "label": "Commit abc1234", "url": "https://github.com/personal-agent-protocol/personal-agent-protocol/commit/abc1234" }
  ]
}
```

Valid `track` values: `draft-1.1`, `published-1.0`, `rfc`, `pre-1.0`.  
Valid `tags` values: `security`, `operations`, `auth`, `discovery`, `conversations`, `commerce`, `extensions`.

## Verification Before Opening a PR

1. Validate JSON syntax:
   ```bash
   jq empty data/timeline.json
   ```
2. Preview locally and check both light and dark modes:
   ```bash
   python3 -m http.server 8000
   ```
3. Verify your new entry filters cleanly by track, topic, and keyword search on `http://localhost:8000`.
