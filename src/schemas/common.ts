import { z } from "zod";

export const UuidSchema = z.string().uuid();
export const IsoDateTimeSchema = z.string().datetime({ offset: true });
export const IsoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}/);

export const ErrorResponseSchema = z.object({
  error: z.string(),
});
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

export const SuccessMessageSchema = z.object({
  message: z.string(),
});
export type SuccessMessage = z.infer<typeof SuccessMessageSchema>;

export const ServiceAddressSchema = z.object({
  addressLine1: z.string().min(1),
  addressLine2: z.string().nullable().optional(),
  city: z.string().min(1),
  state: z.string().min(1),
  zip: z.string().min(1),
});
export type ServiceAddress = z.infer<typeof ServiceAddressSchema>;

export const PreferredWindowSchema = z.object({
  date: IsoDateSchema,
  window: z.string(),
});
export type PreferredWindow = z.infer<typeof PreferredWindowSchema>;
