import { prisma } from "../../prisma.js";

export async function listProjects(params) {
  const page = parseInt(params.page, 10) || 1;
  const pageSize = parseInt(params.pageSize, 10) || 10;
  const { status, budgetMin, budgetMax, q } = params;
  const where = {
    ...(status && { status }),
    ...(budgetMin !== undefined || budgetMax !== undefined
      ? {
          AND: [
            ...(budgetMin !== undefined
              ? [{ budgetMax: { gte: budgetMin } }]
              : []),
            ...(budgetMax !== undefined
              ? [{ budgetMin: { lte: budgetMax } }]
              : []),
          ],
        }
      : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.project.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: "desc" },
      include: { client: { select: { id: true, fullName: true } } },
    }),
    prisma.project.count({ where }),
  ]);

  return { items, total, page, pageSize, pages: Math.ceil(total / pageSize) };
}
