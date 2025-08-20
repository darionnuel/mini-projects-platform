import { z } from "zod";
export const createProjectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  budgetMin: z.number().int().nonnegative(),
  budgetMax: z.number().int().nonnegative()
}).refine(d => d.budgetMin <= d.budgetMax, { message: "budgetMin must be ≤ budgetMax" });

export const updateProjectSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  budgetMin: z.number().int().nonnegative().optional(),
  budgetMax: z.number().int().nonnegative().optional()
}).refine((d) => {
  if (d.budgetMin !== undefined && d.budgetMax !== undefined) return d.budgetMin <= d.budgetMax;
  return true;
}, { message: "budgetMin must be ≤ budgetMax" });

export const listProjectsQuery = z.object({
  status: z.enum(["OPEN","CLOSED"]).optional(),
  budgetMin: z.coerce.number().int().optional(),
  budgetMax: z.coerce.number().int().optional(),
  q: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10)
});
