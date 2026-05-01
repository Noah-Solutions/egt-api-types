import { z } from "zod";
import { BillingClassificationSchema, MembershipTierSchema } from "../enums";
import { IsoDateTimeSchema, IsoDateSchema } from "./common";

export const BillingQueueItemSchema = z.object({
  jobId: z.string().uuid(),
  serviceRequestId: z.string().uuid(),
  customerName: z.string(),
  accountAddress: z.string(),
  category: z.string(),
  closedAt: IsoDateTimeSchema,
  scheduledDate: IsoDateSchema.nullable(),
  membershipTier: MembershipTierSchema.nullable(),
  billingClassification: BillingClassificationSchema.nullable(),
  billingNote: z.string().nullable(),
});
export type BillingQueueItem = z.infer<typeof BillingQueueItemSchema>;

export const BillingQueueResponseSchema = z.array(BillingQueueItemSchema);
export type BillingQueueResponse = z.infer<typeof BillingQueueResponseSchema>;
