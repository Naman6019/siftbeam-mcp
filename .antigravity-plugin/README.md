# Siftbeam.dev for Antigravity

This plugin adds two things to Antigravity:

- **A remote MCP server** (`siftbeam_siftbeam`) with six tools for finding public
  posts on Reddit, Hacker News and the open web where someone is asking for a
  product like yours, scored 1-100 for buying intent.
- **The `find-buying-intent` skill**, which tells the agent the order to call
  those tools in, which ones cost credits, and that every draft is for a person
  to review and post.

Nothing is ever posted automatically.

## Setup

1. Create a workspace and a project at <https://siftbeam.dev>. A new workspace
   starts with 100 credits and needs no card.
2. Create an API key under **Dashboard → Agents**. It looks like `le_live_...`.
3. Install the plugin, enable it, and paste the key when Antigravity asks for
   `SIFTBEAM_API_KEY`.

The key is a workspace key, not a password: revoke it on the Agents page and
create a new one at any time.

## What the agent can ask

- "List my Siftbeam projects."
- "Find posts from the last 7 days scoring 80 or more for my project."
- "Scan live sources now, then show me the top five." (uses the daily scan)
- "Show me the full post for the top signal, then draft a technical reply."
- "How many credits do I have left?"

## Costs

`find_intent_signals` and `draft_reply` cost 1 credit per call and are refunded
when the call fails. Everything else is free. `scan: true` additionally spends
one of the workspace's daily scans.

## Links

- Tool reference: <https://siftbeam.dev/docs/agents>
- MCP overview: <https://siftbeam.dev/mcp>
- Issues: <https://github.com/Naman6019/siftbeam-mcp/issues>
