/**
 * The `instructions` string sent in the MCP `initialize` result.
 *
 * It lives here, beside the tool registry, because two servers publish the same
 * tools: the stdio package (`apps/mcp`) and the remote endpoint
 * (`/api/mcp`). A client that connects to one and then the other must be told
 * the same thing about ordering, costs and posting; a copy in each server is
 * how the two drift and an agent is told `draft_reply` is free on one surface.
 *
 * It carries what no single tool description can: the order to call things in,
 * what costs credits, and that nothing is ever posted. Kept short, because it is
 * read on every session whether or not a tool is used.
 */
export const MCP_INSTRUCTIONS = `Siftbeam.dev finds public posts (Reddit, Hacker News, the open web) where someone is asking for a product like the user's, scores each 1-100 for buying intent, and drafts replies for a person to post.

Typical flow: list_projects -> find_intent_signals (project_id) -> get_intent_details or draft_reply (intent_id).

Costs: find_intent_signals and draft_reply cost 1 credit each; everything else is free. Check get_credit_balance before a batch. find_intent_signals with scan: true also uses the workspace's daily scan allowance, so prefer reading stored signals.

Nothing is ever posted. Show drafts to the user to edit and post themselves; automated self-promotion is treated as spam by Reddit and Hacker News.`;
