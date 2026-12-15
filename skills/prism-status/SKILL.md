---
name: prism-status
description: Reports PRISM GTR freshness/coverage by calling the `prism_status` MCP tool and formatting a detailed status report. Use when the user explicitly requests `prism_status` or asks to run PRISM status.
---

# PRISM Status

## When to use

Use this skill only when the user explicitly asks for `prism_status` (or equivalent phrasing like “run prism status”).

## Workflow

1. Call the MCP tool `prism_status`.
   - Always pass `root` as the current workspace root path.
   - If the user provided a specific repository path, use that as `root` instead.
2. Render a detailed report from the tool output.
3. Provide actionable next steps only from the reported evidence; do not assume a refresh fixes parser setup.

## Output template (detailed)

Return a response in this shape:

- **PRISM version**: `<metadata.prism_version>` (if present)
- **Built at**: `<data.builtAt>`
- **Files indexed**: `<data.fileCount>`
- **Symbols indexed**: `<data.symbolCount>`
- **GTR hash**: `<data.gtr_hash>`

Then add an interpretation block:

- If `symbolCount` is `0` while `fileCount` is greater than `0`: distinguish this
  from staleness. The GTR may have file/import data but no symbol extraction
  because tree-sitter WASM grammars are missing or not configured for the
  indexed languages. Recommend checking PRISM's `wasmPaths`/grammar setup
  first. A refresh alone will not populate symbols when grammars are absent;
  refresh and re-run status only after correcting setup.
- If `symbolCount` and `fileCount` are both `0` or missing: mention that the
  index may have failed, be uninitialized, or point at the wrong `root`;
  suggest verifying `root` and initialization before `prism_refresh`.
- If `builtAt` is noticeably old relative to “now” (use judgment; default
  threshold: ~24h): label the GTR as “possibly stale” and suggest
  `prism_refresh`. Do not infer staleness from `symbolCount` alone.

## Notes

- This skill remains on-demand only; do not call PRISM status proactively.
- PRISM status and GTR checks supplement, but do not replace, the project's
  compiler/type checker, linter, or test suite.
- Do not invent fields that aren’t present in the tool output.
- If the tool call fails, report the failure. Check MCP server availability and
  `root`; suggest refresh only when the index exists or can be initialized.
