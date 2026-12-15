# Agent Bridge

**Add a skill or MCP server once. Use it in Cursor CLI, Kiro CLI, Zed Agent, and shared OpenClaw skills.**

Agent Bridge is a narrow, local-first configuration and distribution control plane for
artifacts that AI coding agents can genuinely share:

- Agent Skills (`SKILL.md` directories)
- MCP servers (JSON) for Cursor and Kiro
- A conservative subset of portable command hooks (Cursor only)

It does not execute agents or start MCP servers. It also does not copy editor
settings, chat history, credentials, or unsupported features. The existing
`zed` target writes personal skills to `~/.agents/skills`; both Zed Agent and
OpenClaw consume that shared location, so there is intentionally no redundant
OpenClaw target. External ACP agents inside Zed still use Cursor/Kiro skill
dirs.

## Install

Node 22 or newer is required.

```bash
npm install -g github:Mihirokte/agent-skills
agent-bridge init
agent-bridge sync
agent-bridge status
```

## Add once

```bash
agent-bridge add skill ./my-skill
agent-bridge add mcp ./mcp.json
agent-bridge add mcp --from cursor
agent-bridge add mcp --from kiro
agent-bridge add mcp --preset prism --project-dir /path/to/prism
agent-bridge add mcp --preset latex --project-dir /path/to/mcp-latex-server --base-path /path/to/tex/files
agent-bridge add mcp --preset openclaw
agent-bridge add hook ./hook.json
agent-bridge watch
```

The built-in presets create canonical MCP definitions; they do not launch the
servers. PRISM requires a built `packages/mcp-server/dist/cli.js`. LaTeX
requires `latex_server.py` plus an explicit file root. Agent Bridge validates
and realpath-normalizes these directories and stores command/argument arrays
without shell interpolation. The OpenClaw preset stores `openclaw mcp serve`
as an executable plus separate arguments.

## Capability matrix

| Artifact | Cursor CLI | Kiro CLI | Zed Agent |
|----------|------------|----------|-----------|
| Skills | `~/.cursor/skills` | `~/.kiro/skills` | `~/.agents/skills` (also consumed by OpenClaw) |
| MCP | `~/.cursor/mcp.json` | `~/.kiro/settings/mcp.json` | `~/.config/zed/settings.json` → `context_servers` |
| Portable hooks | native `hooks.json` | unsupported | unsupported |

See [the full matrix](docs/CAPABILITY_MATRIX.md).

## Bundled skills

| Skill | Purpose |
|-------|---------|
| `agent-bridge` | Teaches agents to use this package when adding shared config |
| `aws` | Safe, profile-agnostic AWS CLI workflow |
| `swarm` | Native multi-agent decomposition and synthesis |
| `prism-status` | PRISM MCP status workflow |
| `debate` | Thin launcher for the separately installed Debate Hall app |
| `debate-shutdown` | Stops Debate Hall workers without duplicating its runtime |

## Conflict safety

The canonical store is `~/.agent-bridge`.

1. New native skills/MCP servers are imported.
2. Matching items are left alone.
3. Divergent items are **not overwritten**. Both versions remain intact and a
   copy is written under `~/.agent-bridge/conflicts/`.
4. Non-conflicting canonical items are materialized to all enabled targets.

## Secrets

Likely MCP secrets from target imports and direct JSON files are replaced with
`${ENV_NAME}` in the canonical JSON. The local value is kept in
`~/.agent-bridge/secrets.env`, which must never be committed. Preset paths are
explicit machine-local configuration and are not hard-coded by Agent Bridge.
See [Privacy](docs/PRIVACY.md).

## Development

```bash
npm install
npm run check
node dist/cli.js --help
```

MIT licensed.
