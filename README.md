# Siftbeam.dev MCP server

Find public posts where someone is asking for a product like yours, while they
are still choosing.

[Siftbeam.dev](https://siftbeam.dev) scans Reddit, Hacker News and the
open web for posts that match your product, scores each one 1–100 for buying
intent, and drafts a reply for you to edit and post. This server gives any MCP
client (Claude Code, Antigravity, Cursor, VS Code, Cline, Windsurf) the same
data as six tools, over a remote HTTP endpoint or a local stdio process.

Nothing is ever posted for you.

## Quick start

1. Sign up at [siftbeam.dev](https://siftbeam.dev). A new workspace
   starts with **100 credits, no card required**.
2. Create a project for your product, then an API key under
   **Dashboard → Agents**. Keys look like `le_live_...`.
3. Add the server to your client (below), then ask it something.

## Install

Every client runs the same command, `npx -y @siftbeam.dev/mcp`, with your
key in `SIFTBEAM_API_KEY`. Node 20 or newer is required.

> Renamed from `@launchengine-dev/mcp`. The legacy
> `LAUNCHENGINE_DEV_API_KEY` and `LAUNCHENGINE_DEV_API_URL` variables are still
> read when the `SIFTBEAM_*` names are not set, so an existing config keeps
> working after you swap the package name.

### Claude Desktop

Download the `.mcpb` bundle from the
[latest release](https://github.com/Naman6019/siftbeam-mcp/releases/latest)
and open it: Claude Desktop installs it and asks for the key.

Or add it by hand, in `~/Library/Application Support/Claude/claude_desktop_config.json`
(macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "siftbeam": {
      "command": "npx",
      "args": ["-y", "@siftbeam.dev/mcp"],
      "env": { "SIFTBEAM_API_KEY": "le_live_..." }
    }
  }
}
```

### Claude Code

```bash
claude mcp add siftbeam \
  --env SIFTBEAM_API_KEY=le_live_... \
  -- npx -y @siftbeam.dev/mcp
```

### Cursor, Cline and Windsurf

The same `mcpServers` block as Claude Desktop, in:

| Client | File |
| :--- | :--- |
| Cursor | `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project) |
| Cline | Cline → MCP Servers → Configure → `cline_mcp_settings.json` |
| Windsurf | `~/.codeium/windsurf/mcp_config.json` |

### VS Code

`.vscode/mcp.json` uses `servers` rather than `mcpServers`, and can prompt for
the key once and keep it out of the file:

```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "siftbeam-key",
      "description": "Siftbeam.dev API key (le_live_...)",
      "password": true
    }
  ],
  "servers": {
    "siftbeam": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@siftbeam.dev/mcp"],
      "env": { "SIFTBEAM_API_KEY": "${input:siftbeam-key}" }
    }
  }
}
```

## Remote MCP — no npm, no Node

The same six tools are served over Streamable HTTP at
`https://siftbeam.dev/api/mcp`, authenticated with the same workspace key. This
is the shortest path: nothing is installed and nothing runs on your machine.

```bash
claude mcp add --transport http siftbeam https://siftbeam.dev/api/mcp \
  --header "Authorization: Bearer le_live_..."
```

Antigravity (App, IDE and CLI) uses `serverUrl` in
`~/.gemini/config/mcp_config.json`, or `.agents/mcp_config.json` for one
workspace:

```json
{
  "mcpServers": {
    "siftbeam": {
      "serverUrl": "https://siftbeam.dev/api/mcp",
      "headers": { "Authorization": "Bearer le_live_..." }
    }
  }
}
```

Cursor and Windsurf take the same entry under `url` instead of `serverUrl`.

## Installer — still no npm

`install.sh` writes a client's configuration directly. It defaults to the remote
endpoint, so it needs neither npm nor Node:

```bash
curl -fsSL https://siftbeam.dev/install.sh | sh -s -- \
  --client claude-code --key le_live_...
```

`--client` accepts `claude-code`, `antigravity`, `cursor`, or `print` (prints
the JSON and writes nothing). Add `--stdio` to download a self-contained bundle
from the latest release and run it with Node instead; the installer verifies the
published SHA-256 before using it.

## Claude Code plugin

The plugin bundles the remote server and the `find-buying-intent` skill, and
prompts for the key once instead of putting it in a project file:

```bash
/plugin marketplace add Naman6019/siftbeam-mcp
/plugin install siftbeam@siftbeam
```

## Antigravity plugin

The same repository is an Antigravity plugin: `.antigravity-plugin/plugin.json`
points at `mcp_config.json` (which asks for `SIFTBEAM_API_KEY` when enabled) and
the shared `find-buying-intent` skill.

```bash
git clone https://github.com/Naman6019/siftbeam-mcp
agy plugin install ./siftbeam-mcp
```

## What to ask

- "List my Siftbeam projects."
- "Find posts from the last 7 days scoring 80 or more for my project."
- "Scan live sources now, then show me the top five." *(uses a daily scan)*
- "Show me the full post for the top signal, then draft a technical reply."
- "Start monitoring the keyword 'alternative to Mixpanel' for this project."
- "How many credits do I have left?"

## Tools

| Tool | Cost | Changes data | What it does |
| :--- | :--- | :--- | :--- |
| `list_projects` | free | no | Your projects: name, URL, description, target ICP, competitors. Start here |
| `get_credit_balance` | free | no | Credit balance and plan |
| `find_intent_signals` | 1 credit | no | Scored posts for a project, highest intent first. `scan: true` searches live sources first |
| `get_intent_details` | free | no | One signal in full: post, author, score, reasons, saved draft |
| `draft_reply` | 1 credit | saves the draft | A reply for you to review and post, in a `consultative`, `direct` or `technical` tone |
| `subscribe_to_keyword` | free | yes | Add a keyword for a project's scans to search |

Every parameter is described in the tool schema your client receives. The full
reference, generated from the same schemas, is at
<https://siftbeam.dev/docs/agents>.

The tools carry MCP annotations, so a client can ask before the two that spend
credits: neither is marked read-only, even though they only read posts.

## Costs and limits

- `find_intent_signals` and `draft_reply` cost 1 credit per call. A failed call
  is refunded. Everything else is free.
- `scan: true` also uses one of the workspace's daily scans (one a day on the
  free plan, shared across projects). Without it, the tool reads signals that
  earlier scans already found, which is fast and the usual choice.
- Requests are rate limited per key (60 a minute by default).

## Two things to know before you automate

**Drafts are assistive.** `draft_reply` returns text for a person to review and
post, and it never posts. Drafts help with the poster's problem and name no
product. Reddit and Hacker News both treat automated self-promotion as spam,
and your account is the one that would be actioned.

**Scanning is metered twice.** The call costs a credit, and `scan: true`
additionally spends the daily scan allowance.

## Environment

| Variable | Required | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `SIFTBEAM_API_KEY` | yes | — | Workspace key, `le_live_...`. Every call fails with `UNAUTHORIZED_KEY` without it |
| `SIFTBEAM_API_URL` | no | `https://siftbeam.dev/api` | API base URL. Only set this when running the API yourself |
| `LAUNCHENGINE_DEV_API_KEY` | no | — | Legacy name, read only when `SIFTBEAM_API_KEY` is unset |
| `LAUNCHENGINE_DEV_API_URL` | no | — | Legacy name, read only when `SIFTBEAM_API_URL` is unset |

The server starts and lists its tools without a key, so a client or registry
can inspect it before you have one.

## Troubleshooting

**It runs but nothing happens.** That is expected. This is a stdio server: it
prints one line to stderr, then waits for an MCP client to send JSON-RPC on
stdin.

```
$ npx -y @siftbeam.dev/mcp
[siftbeam-mcp] v0.0.4 ready on stdio (API: https://siftbeam.dev/api). Key loaded.
```

If you do not see that line, the install failed. `--help` prints usage and
config snippets, and `--version` prints the version; both exit immediately.

**`UNAUTHORIZED_KEY`.** The key is missing, mistyped or revoked. Check its
status on the Agents page, and create a new key if it was revoked.

**`INSUFFICIENT_CREDITS`.** The call costs more credits than the workspace
has. `get_credit_balance` shows the balance; the Billing page shows plans.

**`RATE_LIMITED` from a scan.** The day's scans are used up. Read stored
signals instead (`scan: false`), or wait for the allowance to reset.

**`'siftbeam-mcp' is not recognized`.** You ran `npx` from inside this
package's own directory, where npm treats it as the package you asked for and
never links its `bin`. Run it from anywhere else.

## Links

- Reference: <https://siftbeam.dev/docs/agents>
- Issues: <https://github.com/Naman6019/siftbeam-mcp/issues>
- npm: [`@siftbeam.dev/mcp`](https://www.npmjs.com/package/@siftbeam.dev/mcp)

## License

MIT

