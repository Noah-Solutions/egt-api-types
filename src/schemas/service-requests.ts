import { z } from "zod";
import {
  ServiceCategorySchema,
  UrgencySchema,
  ServiceRequestStatusSchema,
  MembershipTierSchema,
  MembershipStatusSchema,
} from "../enums";
import { IsoDateTimeSchema, IsoDateSchema, ServiceAddressSchema, PreferredWindowSchema } from "./common";

export const ServiceRequestSchema = z.object({
  id: z.string().uuid(),
  accountId: z.string().uuid().nullable(),
  category: ServiceCategorySchema,
  urgency: UrgencySchema,
  description: z.string(),
  preferredWindows: z.array(PreferredWindowSchema).default([]),
  status: ServiceRequestStatusSchema,
  previousStatus: ServiceRequestStatusSchema.nullable(),
  contactName: z.string().nullable(),
  contactPhone: z.string().nullable(),
  contactEmail: z.string().nullable(),
  serviceAddress: ServiceAddressSchema.nullable(),
  createdAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
});
export type ServiceRequest = z.infer<typeof ServiceRequestSchema>;

export const ServiceRequestQueueItemSchema = ServiceRequestSchema.extend({
  account: z
    .object({
      id: z.string().uuid(),
      addressLine1: z.string(),
      city: z.string(),
      customer: z.object({
        id: z.string().uuid(),
        firstName: z.string(),
        lastName: z.string(),
        primaryPhone: z.string(),
      }),
      membership: z
        .object({
          tier: MembershipTierSchema,
          status: MembershipStatusSchema,
        })
        .nullable(),
    })
    .nullable(),
  job: z
    .object({
      id: z.string().uuid(),
      assignedTechnicianId: z.string().uuid().nullable(),
      scheduledDate: IsoDateSchema.nullable(),
      followUpNeeded: z.boolean(),
      rescheduleReason: z.string().nullable(),
    })
    .nullable(),
});
export type ServiceRequestQueueItem = z.infer<typeof ServiceRequestQueueItemSchema>;

export const CreateServiceRequestSchema = z
  .object({
    accountId: z.string().uuid().nullable().optional(),
    category: ServiceCategorySchema,
    urgency: UrgencySchema,
    description: z.string().min(1),
    preferredWindows: z.array(PreferredWindowSchema).optional(),
    contactName: z.string().nullable().optional(),
    contactPhone: z.string().nullable().optional(),
    contactEmail: z.string().email().nullable().optional(),
    serviceAddress: ServiceAddressSchema.nullable().optional(),
  })
  .refine(
    (data) =>
      data.accountId ||
      (data.contactName && data.contactPhone && data.contactEmail && data.serviceAddress),
    {
      message: "Either accountId or full contact info + serviceAddress is required",
    }
  );
export type CreateServiceRequest = z.infer<typeof CreateServiceRequestSchema>;

export const UpdateServiceRequestSchema = z.object({
  status: ServiceRequestStatusSchema.optional(),
  category: ServiceCategorySchema.optional(),
  urgency: UrgencySchema.optional(),
  description: z.string().min(1).optional(),
  accountId: z.string().uuid().nullable().optional(),
});
export type UpdateServiceRequest = z.infer<typeof UpdateServiceRequestSchema>;

export const CoverageSuggestionSchema = z.object({
  classification: z.enum(["COVERED", "DISCOUNTED", "BILLABLE"]),
  ruleType: z.string().nullable(),
  ruleValue: z.number().nullable(),
  note: z.string().nullable(),
});
export type CoverageSuggestion = z.infer<typeof CoverageSuggestionSchema>;
