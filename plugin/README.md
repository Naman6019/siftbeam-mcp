# Siftbeam.dev for Claude

Finds public Reddit, Hacker News and open-web posts where someone is asking for a product like yours, scores each one 1-100 for buying intent, and drafts a reply that you review and post yourself. Nothing is ever posted for you.

## Install

In Claude Code:

```
/plugin marketplace add Naman6019/siftbeam-mcp
/plugin install siftbeam@siftbeam
```

Claude Code asks for your Siftbeam API key when the plugin is enabled and stores it as a secret. Create a key in the dashboard at https://siftbeam.dev/dashboard/agents. A free workspace works.

## What it does

The plugin connects Claude to the hosted Siftbeam MCP server at https://siftbeam.dev/api/mcp. There is nothing to install or run locally.

| Tool | What it does | Credits |
| --- | --- | --- |
| `list_projects` | Lists the projects in your workspace | free |
| `find_intent_signals` | Returns scored posts for a project | 1 |
| `get_intent_details` | Returns one post's full details | free |
| `draft_reply` | Drafts a reply for you to edit and post | 1 |
| `subscribe_to_keyword` | Adds a keyword to monitor | free |
| `get_credit_balance` | Shows your remaining credits | free |

The bundled `find-buying-intent` skill tells Claude how to use these tools together.

## Privacy and safety

- The plugin reads public posts only.
- Drafts are shown to you to edit and post. Nothing is posted automatically.
- Your API key is sent only to siftbeam.dev, as a bearer token.
- Privacy policy: https://siftbeam.dev/privacy

Support: support@siftbeam.dev. License: MIT.
