import { z } from "zod";

export const TechnicianSchema = z.object({
  id: z.string().uuid(),
  name: z.string().nullable(),
  email: z.string().email(),
});
export type Technician = z.infer<typeof TechnicianSchema>;

export const TechnicianListResponseSchema = z.array(TechnicianSchema);
export type TechnicianListResponse = z.infer<typeof TechnicianListResponseSchema>;
