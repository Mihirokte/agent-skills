import fs from "node:fs";
import path from "node:path";
import type { McpServers } from "./types.js";

export const MCP_PRESETS = ["prism", "latex", "openclaw"] as const;
export type McpPresetName = (typeof MCP_PRESETS)[number];

export interface McpPresetOptions {
  projectDir?: string;
  basePath?: string;
}

function requiredDirectory(
  value: string | undefined,
  option: "--project-dir" | "--base-path",
  preset: McpPresetName,
): string {
  if (!value) {
    throw new Error(`${option} is required for the ${preset} MCP preset`);
  }
  const resolved = path.resolve(value);
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) {
    throw new Error(`${option} must be an existing directory: ${resolved}`);
  }
  return fs.realpathSync(resolved);
}

function requiredFile(file: string, preset: McpPresetName): string {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    throw new Error(`${preset} MCP entrypoint not found: ${file}`);
  }
  return file;
}

/** Build a local stdio MCP definition. This only creates configuration. */
export function createMcpPreset(
  preset: string,
  options: McpPresetOptions = {},
): McpServers {
  if (!MCP_PRESETS.includes(preset as McpPresetName)) {
    throw new Error(
      `Unknown MCP preset "${preset}" (expected ${MCP_PRESETS.join("|")})`,
    );
  }

  switch (preset as McpPresetName) {
    case "prism": {
      if (options.basePath) {
        throw new Error("--base-path is only valid with the latex MCP preset");
      }
      const projectDir = requiredDirectory(options.projectDir, "--project-dir", "prism");
      const entrypoint = requiredFile(
        path.join(projectDir, "packages", "mcp-server", "dist", "cli.js"),
        "prism",
      );
      return {
        prism: {
          command: "node",
          args: [entrypoint],
        },
      };
    }
    case "latex": {
      const projectDir = requiredDirectory(options.projectDir, "--project-dir", "latex");
      const basePath = requiredDirectory(options.basePath, "--base-path", "latex");
      requiredFile(path.join(projectDir, "latex_server.py"), "latex");
      return {
        latex: {
          command: "uv",
          args: ["--directory", projectDir, "run", "latex_server.py"],
          env: { LATEX_SERVER_BASE_PATH: basePath },
        },
      };
    }
    case "openclaw":
      if (options.projectDir || options.basePath) {
        throw new Error("The openclaw MCP preset does not accept project paths");
      }
      return {
        openclaw: {
          command: "openclaw",
          args: ["mcp", "serve"],
        },
      };
  }
}
