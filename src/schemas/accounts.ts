import { z } from "zod";
import { AccountTypeSchema, InstalledBySchema, MembershipTierSchema, MembershipStatusSchema } from "../enums";
import { IsoDateTimeSchema, IsoDateSchema } from "./common";

export const MembershipSchema = z.object({
  id: z.string().uuid(),
  accountId: z.string().uuid(),
  tier: MembershipTierSchema,
  status: MembershipStatusSchema,
  startDate: IsoDateSchema,
  renewalDate: IsoDateSchema.nullable(),
  createdAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
});
export type Membership = z.infer<typeof MembershipSchema>;

export const AccountSchema = z.object({
  id: z.string().uuid(),
  customerId: z.string().uuid(),
  type: AccountTypeSchema,
  name: z.string().nullable(),
  addressLine1: z.string(),
  addressLine2: z.string().nullable(),
  city: z.string(),
  state: z.string(),
  zip: z.string(),
  installedBy: InstalledBySchema,
  createdAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
  membership: MembershipSchema.nullable().optional(),
});
export type Account = z.infer<typeof AccountSchema>;

export const CreateAccountRequestSchema = z.object({
  customerId: z.string().uuid(),
  type: AccountTypeSchema,
  name: z.string().nullable().optional(),
  addressLine1: z.string().min(1),
  addressLine2: z.string().nullable().optional(),
  city: z.string().min(1),
  state: z.string().min(1),
  zip: z.string().min(1),
  installedBy: InstalledBySchema,
});
export type CreateAccountRequest = z.infer<typeof CreateAccountRequestSchema>;

export const UpdateAccountRequestSchema = CreateAccountRequestSchema.partial().omit({ customerId: true });
export type UpdateAccountRequest = z.infer<typeof UpdateAccountRequestSchema>;

export const UpsertMembershipRequestSchema = z.object({
  tier: MembershipTierSchema,
  status: MembershipStatusSchema,
  startDate: IsoDateSchema,
  renewalDate: IsoDateSchema.nullable().optional(),
});
export type UpsertMembershipRequest = z.infer<typeof UpsertMembershipRequestSchema>;

export const BenefitUsageSchema = z.object({
  category: z.string(),
  ruleType: z.string(),
  totalAllowed: z.number().nullable(),
  used: z.number(),
  remaining: z.number().nullable(),
  cycleStart: IsoDateSchema,
  cycleEnd: IsoDateSchema.nullable(),
});
export type BenefitUsage = z.infer<typeof BenefitUsageSchema>;

export const BenefitsResponseSchema = z.array(BenefitUsageSchema);
export type BenefitsResponse = z.infer<typeof BenefitsResponseSchema>;
