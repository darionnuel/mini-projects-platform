import { prisma } from "../../prisma.js";

export async function createApplication({
  projectId,
  freelancerId,
  coverLetter,
  bidAmount,
}) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project || project.status !== "OPEN")
    throw { status: 400, message: "Project not open" };

  try {
    return await prisma.application.create({
      data: { projectId, freelancerId, coverLetter, bidAmount },
    });
  } catch (e) {
    if (e.code === "P2002") throw { status: 409, message: "Already applied" };
    throw e;
  }
}

export async function listApplicationsForProject(projectId, user) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) throw { status: 404, message: "Not found" };
  if (!(user.role === "ADMIN" || project.clientId === user.id))
    throw { status: 403, message: "Forbidden" };

  return prisma.application.findMany({
    where: { projectId },
    include: { freelancer: { select: { id: true, name: true } } },
  });
}

export async function listMyApplications(freelancerId) {
  return prisma.application.findMany({
    where: { freelancerId },
    include: { project: { select: { id: true, title: true, status: true } } },
  });
}
