import { z } from "zod";

export const RoleSchema = z.enum(["CUSTOMER", "GM", "TECHNICIAN", "BOOKKEEPER", "ADMIN"]);
export type Role = z.infer<typeof RoleSchema>;

export const AccountTypeSchema = z.enum(["RESIDENTIAL", "COMMERCIAL"]);
export type AccountType = z.infer<typeof AccountTypeSchema>;

export const InstalledBySchema = z.enum(["EGT", "OTHER"]);
export type InstalledBy = z.infer<typeof InstalledBySchema>;

export const MembershipTierSchema = z.enum(["BASIC", "ELITE", "PLATINUM"]);
export type MembershipTier = z.infer<typeof MembershipTierSchema>;

export const MembershipStatusSchema = z.enum(["ACTIVE", "CANCELED", "EXPIRED"]);
export type MembershipStatus = z.infer<typeof MembershipStatusSchema>;

export const ServiceCategorySchema = z.enum([
  "SOMETHING_WRONG",
  "MAINTENANCE",
  "CLEANING",
  "INSPECTION",
  "BATTERY",
  "WARRANTY",
  "OTHER",
]);
export type ServiceCategory = z.infer<typeof ServiceCategorySchema>;

export const UrgencySchema = z.enum(["NORMAL", "URGENT"]);
export type Urgency = z.infer<typeof UrgencySchema>;

export const ServiceRequestStatusSchema = z.enum([
  "SUBMITTED",
  "UNDER_REVIEW",
  "SCHEDULED",
  "IN_PROGRESS",
  "COMPLETE",
  "CLOSED",
  "RESCHEDULE_REQUESTED",
  "CANCEL_REQUESTED",
  "CANCELED",
]);
export type ServiceRequestStatus = z.infer<typeof ServiceRequestStatusSchema>;

export const BillingStatusSchema = z.enum(["PENDING", "BILLED", "NOT_APPLICABLE"]);
export type BillingStatus = z.infer<typeof BillingStatusSchema>;

export const BillingClassificationSchema = z.enum(["COVERED", "DISCOUNTED", "BILLABLE"]);
export type BillingClassification = z.infer<typeof BillingClassificationSchema>;

export const CoverageRuleTypeSchema = z.enum([
  "FREE_PER_YEAR",
  "DISCOUNT_PERCENT",
  "INCLUDED_HOURS",
  "FULL_PRICE",
]);
export type CoverageRuleType = z.infer<typeof CoverageRuleTypeSchema>;
