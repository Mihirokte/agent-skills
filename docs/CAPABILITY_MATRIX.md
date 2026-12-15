# Capability matrix

agent-bridge only materializes artifacts a target **actually supports**.

| Artifact | Cursor CLI | Kiro CLI | Zed Agent |
|----------|------------|----------|-----------|
| Skills (`SKILL.md` directory) | `~/.cursor/skills/<id>/` | `~/.kiro/skills/<id>/` | `~/.agents/skills/<id>/` (shared with OpenClaw) |
| MCP servers | `~/.cursor/mcp.json` | `~/.kiro/settings/mcp.json` | `~/.config/zed/settings.json` → `context_servers` |
| Portable command hooks | Native `~/.cursor/hooks.json` | **Unsupported** | **Unsupported** |

## Shared Zed/OpenClaw skills note

- The compatible target ID remains `zed`.
- Its personal-skills path is `~/.agents/skills/`, consumed by both Zed Agent
  and OpenClaw. Agent Bridge does not create a duplicate OpenClaw target or
  directory.
- The OpenClaw MCP preset is separate: it distributes an MCP client definition
  for `openclaw mcp serve`; it does not start OpenClaw.

## Zed note

- Skills docs: https://zed.dev/docs/ai/skills → `~/.agents/skills/`
- MCP docs: https://zed.dev/docs/ai/mcp → `context_servers` in settings ([Configuring Zed](https://zed.dev/docs/configuring-zed))
- Settings file: `~/.config/zed/settings.json` (JSONC; comments preserved)
- **Zed Agent** uses synced skills + context_servers
- **External ACP** (Cursor / Kiro in Zed) use Cursor/Kiro native skill + MCP paths — also synced

## Design rules

1. **Canonical store** — `~/.agent-bridge/` holds the source of truth.
2. **Materialize** — adapters copy/merge into native paths.
3. **Symlinks** — only with `agent-bridge init --link` (last resort).
4. **No unsupported features** — do not invent targets or features a client does not support.
5. **Configuration only** — distribute definitions; never start agents or MCP servers.
6. **Secrets** — scrubbed to `${ENV}` in the store; real values in `secrets.env`.
