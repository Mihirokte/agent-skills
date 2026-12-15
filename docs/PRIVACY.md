# Privacy

agent-bridge is meant to be **published and shared**. Keep personal data out of the git repo.

## Never commit

- `~/.agent-bridge/secrets.env`
- Real API keys, tokens, cookies, OAuth material
- Machine inventory dumps / IDE `settings.json` snapshots
- Absolute Windows/macOS home paths tied to one user

## What sync does with secrets

When pulling MCP configs from Cursor or Kiro, or adding a JSON file directly,
values that look like secrets are replaced with `${PLACEHOLDER}` in
`~/.agent-bridge/mcp/servers.json`. The original value is appended to local
`secrets.env` so push can expand it on this machine only. Raw detected values
are not printed or placed in canonical JSON.

Secret detection is a safety net, not a guarantee. Review the canonical store
before sharing it.

## Local presets and paths

PRISM and LaTeX presets require explicit existing project directories; LaTeX
also requires an explicit base path. The normalized paths remain in your local
canonical configuration, so review before publishing that file. Agent Bridge
does not hard-code a username or home path, interpolate these values through a
shell, execute an agent, or start a preset server.

## Safe to share

- This repository (templates use placeholders)
- Skill markdown without credentials
- MCP definitions that use `npx`/`uvx`/`docker` and `${ENV}` for keys
- Capability docs and the meta-skill

## Reporting

If you find a path that copies raw secrets into the canonical JSON without scrubbing, open an issue.
