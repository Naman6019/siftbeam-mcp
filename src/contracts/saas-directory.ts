import { z } from "zod";
import { idSchema } from "./common.js";

export const saasCategorySchema = z.enum([
  "developer-tools",
  "fintech",
  "marketing",
  "productivity",
  "ai-tools",
  "general",
]);
export type SaasCategory = z.infer<typeof saasCategorySchema>;

export const saasListingStatusSchema = z.enum(["pending", "approved", "rejected"]);
export type SaasListingStatus = z.infer<typeof saasListingStatusSchema>;

export const submitSaasListingSchema = z
  .object({
    projectId: idSchema,
    category: saasCategorySchema,
    pricing: z.string().trim().max(120).optional(),
  })
  .strict();
export type SubmitSaasListingInput = z.infer<typeof submitSaasListingSchema>;

export const reviewSaasListingSchema = z
  .object({
    listingId: idSchema,
    decision: z.enum(["approved", "rejected"]),
    rejectionReason: z.string().trim().max(500).optional(),
    featured: z.boolean().optional(),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (value.decision === "rejected" && !value.rejectionReason) {
      ctx.addIssue({
        code: "custom",
        path: ["rejectionReason"],
        message: "Give a short reason so the owner knows what to fix.",
      });
    }
  });
export type ReviewSaasListingInput = z.infer<typeof reviewSaasListingSchema>;
