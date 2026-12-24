# Poppy (PAP) Evolution Guide

Live site: **https://devashishpm.github.io/pap-evolution/**

Independent engineering & product field guide tracking the [Personal Agent Protocol (Poppy)](https://github.com/personal-agent-protocol/personal-agent-protocol) from draft `0.1` to frozen **Published `1.0`**, evolving **Draft `1.1`**, and standalone RFCs — pinned to exact upstream commits.

## Updating the Guide

All timeline entries, version metadata, extensions, and comprehension quiz items live in [`data/timeline.json`](./data/timeline.json).

1. Compare upstream `personal-agent-protocol/personal-agent-protocol` against `meta.upstreamHead` in `data/timeline.json`.
2. When a verified spec/draft/RFC change lands, prepend a new entry to `entries`, update `meta.lastChecked`, `meta.lastCheckedLabel`, `meta.upstreamHead`, and `meta.upstreamHeadUrl`.
3. Validate JSON (`jq empty data/timeline.json`) and push to `main` — GitHub Pages publishes automatically.
