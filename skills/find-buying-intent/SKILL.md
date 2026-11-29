---
name: find-buying-intent
description: Find public Reddit, Hacker News and web posts where someone is asking for a product like the user's, scored 1-100 for buying intent, then draft a reply for the person to post. Use when the user asks for leads, buyers, intent signals, "who is asking for X", or wants a reply to a thread.
---

# Find buying intent

Siftbeam.dev finds public posts where someone is choosing a product to buy,
scores each one 1-100, and hands back the ones worth a person's time. Nothing is
ever posted for the user.

## Workflow

1. **Pick the project.** Call `list_projects`. If there is one, use it. If there
   are several, ask which one (or match it to the user's product), because every
   signal belongs to exactly one project.
2. **Check the balance before a batch.** `get_credit_balance` is free.
   `find_intent_signals` and `draft_reply` cost 1 credit each. Say what a batch
   will cost when it is more than a couple of calls.
3. **Read stored signals first.** `find_intent_signals` with no `scan` returns
   what earlier scans already found: fast, deterministic and the usual choice.
   Pass `scan: true` only when the user asks for fresh results or the stored set
   is clearly stale (older than a day). A scan also spends the workspace's daily
   scan allowance, which is separate from the credit.
4. **Present, do not dump.** Show the top signals as a short table ordered by
   score: score, platform, title, age, and the reason the score is high. Do not
   paste raw JSON.
5. **Go deeper only where it matters.** `get_intent_details` for the one the
   user picks. `draft_reply` writes a reply to that post; `tone` is
   `consultative` (default), `direct` or `technical`.

## Rules

- **Never post.** There is no posting tool and no code path that submits
  content. `draft_reply` returns text with `requires_human_post: true`; give it
  to the user to edit and publish, and say so.
- **Drafts name no product.** They help with the poster's problem. Reddit and
  Hacker News treat automated self-promotion as spam, and the user's account is
  the one that would be actioned.
- **A score is not a promise.** 90+ is someone asking for exactly this now,
  75-89 is comparing options, 60-74 is related, below 60 is mostly noise. Say
  which band a signal is in rather than presenting every number as a lead.
- **Respect the daily scan.** If a scan returns `RATE_LIMITED`, the allowance is
  spent; fall back to stored signals instead of retrying.
- **Watch the error codes.** `UNAUTHORIZED_KEY` means the key is missing or
  revoked, `INSUFFICIENT_CREDITS` means the workspace cannot pay, and
  `IDEMPOTENT_REPLAY` means that exact metered call already ran. Report what the
  code says instead of guessing.
