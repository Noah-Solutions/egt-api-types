import { z } from "zod";
import { BillingStatusSchema, BillingClassificationSchema } from "../enums";
import { IsoDateTimeSchema, IsoDateSchema } from "./common";

export const JobSchema = z.object({
  id: z.string().uuid(),
  serviceRequestId: z.string().uuid(),
  assignedTechnicianId: z.string().uuid().nullable(),
  scheduledDate: IsoDateSchema.nullable(),
  scheduledWindow: z.string().nullable(),
  technicianNotes: z.string().nullable(),
  followUpNeeded: z.boolean(),
  followUpNote: z.string().nullable(),
  rescheduleReason: z.string().nullable(),
  rescheduleSuggestedTimes: z.array(z.string()).nullable(),
  billingStatus: BillingStatusSchema,
  billingClassification: BillingClassificationSchema.nullable(),
  billingNote: z.string().nullable(),
  createdAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
});
export type Job = z.infer<typeof JobSchema>;

export const UpdateJobRequestSchema = z.object({
  assignedTechnicianId: z.string().uuid().nullable().optional(),
  scheduledDate: IsoDateSchema.nullable().optional(),
  scheduledWindow: z.string().nullable().optional(),
  technicianNotes: z.string().nullable().optional(),
  followUpNeeded: z.boolean().optional(),
  followUpNote: z.string().nullable().optional(),
  rescheduleReason: z.string().nullable().optional(),
  rescheduleSuggestedTimes: z.array(z.string()).nullable().optional(),
  billingStatus: BillingStatusSchema.optional(),
  billingClassification: BillingClassificationSchema.nullable().optional(),
  billingNote: z.string().nullable().optional(),
});
export type UpdateJobRequest = z.infer<typeof UpdateJobRequestSchema>;

export const CommentSchema = z.object({
  id: z.string().uuid(),
  jobId: z.string().uuid(),
  authorId: z.string().uuid(),
  body: z.string(),
  createdAt: IsoDateTimeSchema,
  author: z
    .object({
      id: z.string().uuid(),
      name: z.string().nullable(),
      email: z.string().email(),
    })
    .optional(),
});
export type Comment = z.infer<typeof CommentSchema>;

export const CreateCommentRequestSchema = z.object({
  body: z.string().min(1),
});
export type CreateCommentRequest = z.infer<typeof CreateCommentRequestSchema>;
