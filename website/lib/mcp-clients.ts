import type { McpServerSpec } from "../scripts/directories.mjs";

type ClientStep = { run: string; note?: string };
type ClientMethod = { id: string; label: string; note?: string; steps: ClientStep[]; variants?: { id: "local" | "http"; label: string; steps: ClientStep[] }[] };

const SAFE = /^[\w@%+=:,./-]+$/;
const shell = (value: string) => (SAFE.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`);
const json = (value: unknown) => JSON.stringify(value, null, 2);
const hasKeys = (value?: Record<string, string>): value is Record<string, string> => !!value && Object.keys(value).length > 0;
const pairs = (value: Record<string, string> | undefined, join: string) => Object.entries(value ?? {}).map(([key, text]) => `${key}${join}${text}`);

const NOTE = "Replace placeholder values with your own. Keep secrets out of shared files; commands containing secrets may be saved in shell history.";

function claude(server: McpServerSpec): ClientMethod {
  const { name, command, args = [], url, env, headers } = server;
  const cli = url
    ? ["claude mcp add --transport http", ...pairs(headers, ": ").map((header) => `--header ${shell(header)}`), name, shell(url)]
    : ["claude mcp add", ...pairs(env, "=").map((pair) => `--env ${shell(pair)}`), name, "--", shell(command!), ...args.map(shell)];
  const entry = url
    ? { type: "http", url, ...(hasKeys(headers) && { headers }) }
    : { type: "stdio", command, ...(args.length > 0 && { args }), ...(hasKeys(env) && { env }) };
  return {
    id: "claude",
    label: "Claude",
    note: NOTE,
    steps: [
      { run: cli.join(" "), note: "Add the server from a terminal. Put --scope user before the server name to make it available in every project." },
      { run: json({ mcpServers: { [name]: entry } }), note: "Or add this to .mcp.json in the project root (shared with your team), or to ~/.claude.json for your own use." },
    ],
  };
}

function opencode(server: McpServerSpec): ClientMethod {
  const { name, command, args = [], url, env, headers } = server;
  const cli = url
    ? ["opencode mcp add", name, "--url", shell(url), ...pairs(headers, "=").map((header) => `--header ${shell(header)}`)]
    : ["opencode mcp add", ...pairs(env, "=").map((pair) => `--env ${shell(pair)}`), name, "--", shell(command!), ...args.map(shell)];
  const entry = url
    ? { type: "remote", url, ...(hasKeys(headers) && { headers }) }
    : { type: "local", command: [command, ...args], ...(hasKeys(env) && { environment: env }) };
  return {
    id: "opencode",
    label: "OpenCode",
    note: NOTE,
    steps: [
      { run: cli.join(" "), note: "Add the server from a terminal. Append --global to make it available in every project." },
      {
        run: json({ $schema: "https://opencode.ai/config.json", mcp: { servers: { [name]: entry } } }),
        note: "Or add this to opencode.jsonc in the project root, or to the global OpenCode config file.",
      },
    ],
  };
}

function copilotCli(server: McpServerSpec): ClientMethod {
  const { name, command, args = [], url, env, headers } = server;
  const entry = url
    ? { type: "http", url, ...(hasKeys(headers) && { headers }), tools: ["*"] }
    : { type: "local", command, ...(args.length > 0 && { args }), ...(hasKeys(env) && { env }), tools: ["*"] };
  return {
    id: "copilot-cli",
    label: "Copilot",
    note: NOTE,
    steps: [
      { run: json({ mcpServers: { [name]: entry } }), note: "Add this to ~/.copilot/mcp-config.json, or use /mcp add inside Copilot CLI." },
    ],
  };
}

function vscode(server: McpServerSpec): ClientMethod {
  const { name, command, args = [], url, env, headers } = server;
  const entry = url
    ? { type: "http", url, ...(hasKeys(headers) && { headers }), tools: ["*"] }
    : { type: "stdio", command, ...(args.length > 0 && { args }), ...(hasKeys(env) && { env }), tools: ["*"] };
  const { tools: _tools, ...profileEntry } = entry;
  return {
    id: "vscode",
    label: "VSCode",
    note: NOTE,
    steps: [
      { run: json({ servers: { [name]: profileEntry } }), note: "Add this to .vscode/mcp.json in the workspace, or use MCP: Open User Configuration for all workspaces." },
      {
        run: `code --add-mcp ${shell(JSON.stringify({ name, ...profileEntry }))}`,
        note: "Or add it to your VS Code profile from a terminal. This uses the older editor-managed format.",
      },
    ],
  };
}

export const clientMethods = (server: McpServerSpec): ClientMethod[] => {
  const { name, command, args, env, url, headers, httpStart, httpNote } = server;
  const specs = [
    ...(url ? [{ id: "http" as const, label: "HTTP", spec: { name, url, headers } }] : []),
    ...(command ? [{ id: "local" as const, label: "Local (stdio)", spec: { name, command, args, env } }] : []),
  ];
  return [claude, opencode, copilotCli, vscode].map((create) => {
    const variants = specs.map(({ id, label, spec }) => {
      const method = create(spec);
      const start = id === "http" && httpStart
        ? [{ run: httpStart, note: httpNote ?? "Start the server in a terminal and keep it running while using this connection." }]
        : [];
      return { id, label, steps: [...start, ...method.steps] };
    });
    const method = create(specs[0].spec);
    return { ...method, steps: variants[0].steps, ...(variants.length > 1 && { variants }) };
  });
};
