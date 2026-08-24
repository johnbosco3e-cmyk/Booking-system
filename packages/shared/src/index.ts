import { z } from "zod";

export const utcDateTimeSchema = z.string().datetime({ offset: true });
export type UtcDateTime = z.infer<typeof utcDateTimeSchema>;

export const healthResponseSchema = z.object({ status: z.literal("ok") });
export type HealthResponse = z.infer<typeof healthResponseSchema>;
