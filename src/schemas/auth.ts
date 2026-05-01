import { z } from "zod";
import { RoleSchema } from "../enums";

export const AuthenticatedUserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string(),
  roles: z.array(RoleSchema),
  customerId: z.string().uuid().nullable(),
});
export type AuthenticatedUser = z.infer<typeof AuthenticatedUserSchema>;

export const LoginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const LoginResponseSchema = z.object({
  accessToken: z.string(),
  user: AuthenticatedUserSchema,
});
export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export const RefreshResponseSchema = LoginResponseSchema;
export type RefreshResponse = z.infer<typeof RefreshResponseSchema>;

export const SignupRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  primaryPhone: z.string().min(1),
});
export type SignupRequest = z.infer<typeof SignupRequestSchema>;

export const SignupResponseSchema = z.object({
  message: z.string(),
  customerId: z.string().uuid(),
});
export type SignupResponse = z.infer<typeof SignupResponseSchema>;

export const MeResponseSchema = AuthenticatedUserSchema;
export type MeResponse = z.infer<typeof MeResponseSchema>;
