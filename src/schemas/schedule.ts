import { z } from "zod";
import { IsoDateSchema } from "./common";

export const ScheduleEntrySchema = z.object({
  jobId: z.string().uuid(),
  serviceRequestId: z.string().uuid(),
  technicianId: z.string().uuid().nullable(),
  scheduledDate: IsoDateSchema,
  scheduledWindow: z.string().nullable(),
  customerName: z.string(),
  address: z.string(),
  category: z.string(),
  status: z.string(),
});
export type ScheduleEntry = z.infer<typeof ScheduleEntrySchema>;

export const ScheduleResponseSchema = z.array(ScheduleEntrySchema);
export type ScheduleResponse = z.infer<typeof ScheduleResponseSchema>;
