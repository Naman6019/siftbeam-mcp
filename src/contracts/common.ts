import { z } from "zod";

export const idSchema = z.string().uuid();
export const isoDateTimeSchema = z.string().datetime({ offset: true });

/**
 * A URL a client may follow as a link.
 *
 * `z.string().url()` accepts any registered scheme, including `javascript:`,
 * `data:` and `ftp:`. React 19 neutralises a `javascript:` href at render time,
 * but the contract is the wrong place to rely on one consumer's defence: Slack
 * mrkdwn (S-09), CSV exports and future clients each need their own guard, and
 * the schema is the only place every consumer sees. `http:`/`https:` only.
 */
export const httpUrlSchema = z
  .string()
  .url()
  .refine(
    (value) => /^https?:\/\//i.test(value),
    "URL must use the http or https scheme",
  );

export const paginationSchema = z.object({
  limit: z.number().int().min(1).max(100).default(20),
  cursor: z.string().optional(),
});
export type Pagination = z.infer<typeof paginationSchema>;

export const pageSchema = z.object({
  next_cursor: z.string().nullable(),
  has_more: z.boolean(),
});
export type Page = z.infer<typeof pageSchema>;

export const intentPlatformSchema = z.enum(["reddit", "twitter", "hackernews"]);
export type IntentPlatform = z.infer<typeof intentPlatformSchema>;

export const intentStatusSchema = z.enum(["new", "replied", "archived"]);
export type IntentStatus = z.infer<typeof intentStatusSchema>;

export const emailStatusSchema = z.enum([
  "verified",
  "catch_all",
  "risky",
  "unknown",
  "unverified",
]);
export type EmailStatus = z.infer<typeof emailStatusSchema>;

export const jobKindSchema = z.enum([
  "scan_social_intent",
  "draft_reply",
  "enrich_leads",
  "generate_comparison",
]);
export type JobKind = z.infer<typeof jobKindSchema>;

export const jobStatusSchema = z.enum([
  "queued",
  "running",
  "succeeded",
  "failed",
  "dead",
]);
export type JobStatus = z.infer<typeof jobStatusSchema>;

export const planTypeSchema = z.enum([
  "free_trial",
  "solo",
  "radar",
  "radar_byok",
  "launch_pass",
]);
export type PlanType = z.infer<typeof planTypeSchema>;

export const creditKindSchema = z.enum([
  "grant",
  "reserve",
  "refund",
  "purchase",
  "expire",
]);
export type CreditKind = z.infer<typeof creditKindSchema>;
