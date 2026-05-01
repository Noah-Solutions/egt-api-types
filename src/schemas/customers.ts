import { z } from "zod";
import { MembershipTierSchema, MembershipStatusSchema, AccountTypeSchema, InstalledBySchema } from "../enums";
import { IsoDateTimeSchema } from "./common";

export const CustomerSchema = z.object({
  id: z.string().uuid(),
  primaryPhone: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  additionalPhones: z.array(z.string()).default([]),
  createdAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
});
export type Customer = z.infer<typeof CustomerSchema>;

export const CustomerWithAccountsSchema = CustomerSchema.extend({
  accounts: z.array(
    z.object({
      id: z.string().uuid(),
      type: AccountTypeSchema,
      name: z.string().nullable(),
      addressLine1: z.string(),
      city: z.string(),
      state: z.string(),
      installedBy: InstalledBySchema,
      membership: z
        .object({
          tier: MembershipTierSchema,
          status: MembershipStatusSchema,
        })
        .nullable(),
    })
  ),
});
export type CustomerWithAccounts = z.infer<typeof CustomerWithAccountsSchema>;

export const CustomerListResponseSchema = z.array(CustomerWithAccountsSchema);
export type CustomerListResponse = z.infer<typeof CustomerListResponseSchema>;

export const CreateCustomerRequestSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  primaryPhone: z.string().min(1),
});
export type CreateCustomerRequest = z.infer<typeof CreateCustomerRequestSchema>;

export const UpdateCustomerRequestSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  email: z.string().email().optional(),
  primaryPhone: z.string().min(1).optional(),
  additionalPhones: z.array(z.string()).optional(),
});
export type UpdateCustomerRequest = z.infer<typeof UpdateCustomerRequestSchema>;
