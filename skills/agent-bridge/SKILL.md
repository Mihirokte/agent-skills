---
name: agent-bridge
description: >-
  Keep skills, MCP servers, and hooks in sync across Cursor CLI, Kiro CLI, Zed
  Agent, and OpenClaw's shared personal-skills path via agent-bridge. Use when
  the user installs, adds, removes, or asks to share an MCP server or skill
  across AI coding agents. Zed Agent and OpenClaw consume ~/.agents/skills;
  ACP Cursor/Kiro in Zed use their own skill dirs.
---

# Agent Bridge

When the user adds or changes a **skill**, **MCP server**, or **hook** for Cursor,
Kiro, or Zed Agent and wants it elsewhere, use **agent-bridge**.

## Commands

```bash
agent-bridge init
agent-bridge sync
agent-bridge add skill ./path/to/my-skill
agent-bridge add mcp --from kiro
agent-bridge add mcp ./servers.json
agent-bridge add mcp --preset prism --project-dir /path/to/prism
agent-bridge add mcp --preset latex --project-dir /path/to/server --base-path /path/to/tex
agent-bridge add mcp --preset openclaw
agent-bridge add hook ./hook.json
agent-bridge watch
agent-bridge status
agent-bridge capabilities
```

## Rules

1. Agent Bridge is a configuration/distribution control plane. Do not use it to execute agents or start preset MCP servers.
2. Only sync **skills**, **MCP**, and **hooks** — never IDE settings dumps or secrets into git.
3. Secrets from target imports and direct MCP files belong in `~/.agent-bridge/secrets.env`; raw values must not appear in canonical JSON or output.
4. Kiro: skills + MCP. Zed: skills (`~/.agents/skills`) + MCP (`context_servers` in `~/.config/zed/settings.json`). Hooks: Cursor only.
5. The existing `zed` target's `~/.agents/skills` path is also consumed by OpenClaw. Do not create a separate OpenClaw target or change the target ID.
6. In Zed chat:
   - **Zed Agent** → uses synced `~/.agents/skills` + `context_servers`
   - **Cursor / Kiro ACP** → uses those agents' own skill/MCP dirs (also synced)
7. MCP presets require explicit existing local paths where shown, and only create canonical command/argument definitions.
8. After adding something only in one place, run `agent-bridge sync` or keep `watch` running.
9. Conflicts live under `~/.agent-bridge/conflicts/`; never overwrite silently.

## Install this meta-skill

```bash
agent-bridge init
```
