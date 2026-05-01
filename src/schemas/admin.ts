import { z } from "zod";
import {
  RoleSchema,
  MembershipTierSchema,
  ServiceCategorySchema,
  CoverageRuleTypeSchema,
} from "../enums";
import { IsoDateTimeSchema, IsoDateSchema } from "./common";

// ─── Service Plans ──────────────────────────────────────────

export const ServicePlanSchema = z.object({
  id: z.string().uuid(),
  tier: MembershipTierSchema,
  name: z.string(),
  description: z.string(),
  benefits: z.unknown(),
  discounts: z.unknown(),
  responseWindow: z.string(),
  isActive: z.boolean(),
  createdAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
});
export type ServicePlan = z.infer<typeof ServicePlanSchema>;

export const UpsertServicePlanRequestSchema = z.object({
  tier: MembershipTierSchema,
  name: z.string().min(1),
  description: z.string(),
  benefits: z.unknown(),
  discounts: z.unknown(),
  responseWindow: z.string(),
  isActive: z.boolean().optional(),
});
export type UpsertServicePlanRequest = z.infer<typeof UpsertServicePlanRequestSchema>;

// ─── Service Catalog ────────────────────────────────────────

export const CatalogItemSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string(),
  category: ServiceCategorySchema,
  isActive: z.boolean(),
  createdAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
});
export type CatalogItem = z.infer<typeof CatalogItemSchema>;

export const UpsertCatalogItemRequestSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  category: ServiceCategorySchema,
  isActive: z.boolean().optional(),
});
export type UpsertCatalogItemRequest = z.infer<typeof UpsertCatalogItemRequestSchema>;

// ─── Communication Templates ────────────────────────────────

export const CommunicationTemplateSchema = z.object({
  id: z.string().uuid(),
  triggerEvent: z.string(),
  name: z.string(),
  subject: z.string(),
  body: z.string(),
  isActive: z.boolean(),
  updatedAt: IsoDateTimeSchema,
});
export type CommunicationTemplate = z.infer<typeof CommunicationTemplateSchema>;

export const UpsertCommunicationTemplateRequestSchema = z.object({
  triggerEvent: z.string().min(1),
  name: z.string().min(1),
  subject: z.string(),
  body: z.string(),
  isActive: z.boolean().optional(),
});
export type UpsertCommunicationTemplateRequest = z.infer<typeof UpsertCommunicationTemplateRequestSchema>;

// ─── Coverage Rules ─────────────────────────────────────────

export const CoverageRuleSchema = z.object({
  id: z.string().uuid(),
  tier: MembershipTierSchema.nullable(),
  category: ServiceCategorySchema,
  ruleType: CoverageRuleTypeSchema,
  value: z.number(),
  fallbackRuleType: CoverageRuleTypeSchema.nullable(),
  fallbackValue: z.number().nullable(),
  priority: z.number().int(),
  isActive: z.boolean(),
  createdAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
});
export type CoverageRule = z.infer<typeof CoverageRuleSchema>;

export const UpsertCoverageRuleRequestSchema = z.object({
  tier: MembershipTierSchema.nullable(),
  category: ServiceCategorySchema,
  ruleType: CoverageRuleTypeSchema,
  value: z.number(),
  fallbackRuleType: CoverageRuleTypeSchema.nullable().optional(),
  fallbackValue: z.number().nullable().optional(),
  priority: z.number().int().optional(),
  isActive: z.boolean().optional(),
});
export type UpsertCoverageRuleRequest = z.infer<typeof UpsertCoverageRuleRequestSchema>;

// ─── Users ──────────────────────────────────────────────────

export const AdminUserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().nullable(),
  customerId: z.string().uuid().nullable(),
  roles: z.array(RoleSchema),
  createdAt: IsoDateTimeSchema,
});
export type AdminUser = z.infer<typeof AdminUserSchema>;

export const CreateAdminUserRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1),
  roles: z.array(RoleSchema).min(1),
});
export type CreateAdminUserRequest = z.infer<typeof CreateAdminUserRequestSchema>;

export const UpdateAdminUserRequestSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(8).optional(),
  name: z.string().min(1).optional(),
  roles: z.array(RoleSchema).min(1).optional(),
});
export type UpdateAdminUserRequest = z.infer<typeof UpdateAdminUserRequestSchema>;

// ─── Tech Schedules ─────────────────────────────────────────

export const TechScheduleSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  dayOfWeek: z.number().int().min(0).max(6),
  startTime: z.string(),
  endTime: z.string(),
  isAvailable: z.boolean(),
});
export type TechSchedule = z.infer<typeof TechScheduleSchema>;

export const UpsertTechScheduleRequestSchema = z.array(
  z.object({
    dayOfWeek: z.number().int().min(0).max(6),
    startTime: z.string(),
    endTime: z.string(),
    isAvailable: z.boolean(),
  })
);
export type UpsertTechScheduleRequest = z.infer<typeof UpsertTechScheduleRequestSchema>;

// ─── Time Off ───────────────────────────────────────────────

export const TimeOffSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  date: IsoDateSchema,
  startTime: z.string().nullable(),
  endTime: z.string().nullable(),
  reason: z.string().nullable(),
  createdAt: IsoDateTimeSchema,
});
export type TimeOff = z.infer<typeof TimeOffSchema>;

export const CreateTimeOffRequestSchema = z.object({
  userId: z.string().uuid(),
  date: IsoDateSchema,
  startTime: z.string().nullable().optional(),
  endTime: z.string().nullable().optional(),
  reason: z.string().nullable().optional(),
});
export type CreateTimeOffRequest = z.infer<typeof CreateTimeOffRequestSchema>;
