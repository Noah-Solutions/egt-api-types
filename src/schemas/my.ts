import { z } from "zod";
import { AccountSchema } from "./accounts";
import { ServiceRequestSchema } from "./service-requests";
import { CustomerSchema } from "./customers";

export const MyAccountsResponseSchema = z.array(AccountSchema);
export type MyAccountsResponse = z.infer<typeof MyAccountsResponseSchema>;

export const MyRequestsResponseSchema = z.array(ServiceRequestSchema);
export type MyRequestsResponse = z.infer<typeof MyRequestsResponseSchema>;

export const MyProfileResponseSchema = CustomerSchema;
export type MyProfileResponse = z.infer<typeof MyProfileResponseSchema>;

export const UpdateMyProfileRequestSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  email: z.string().email().optional(),
  primaryPhone: z.string().min(1).optional(),
  additionalPhones: z.array(z.string()).optional(),
});
export type UpdateMyProfileRequest = z.infer<typeof UpdateMyProfileRequestSchema>;
