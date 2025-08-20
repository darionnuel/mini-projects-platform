import { z } from "zod";
export const createApplicationSchema = z.object({
  coverLetter: z.string().min(1),
  bidAmount: z.number().int().positive().optional()
});
