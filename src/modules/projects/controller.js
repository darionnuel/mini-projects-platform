import { prisma } from "../../prisma.js";

export async function createProject(data) {
  //console.log("Data passed to createProject:", data);
  return prisma.project.create({
    data: {
      ...data,
      status: "DRAFT",
      client: {
        connect: { id: data.client },
      },
    },
  });
}

export async function getProject(id) {
  const project = await prisma.project.findUnique({
    where: { id },
    include: { client: { select: { id: true, name: true } } },
  });
  if (!project) throw { status: 404, message: "Not found" };
  return project;
}

export async function updateProject(id, data, userId) {
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) throw { status: 404, message: "Not found" };
  if (project.clientId !== userId) throw { status: 403, message: "Forbidden" };
  return prisma.project.update({ where: { id }, data });
}

export async function deleteProject(id, userId) {
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) throw { status: 404, message: "Not found" };
  if (project.clientId !== userId) throw { status: 403, message: "Forbidden" };
  await prisma.application.deleteMany({ where: { projectId: id } });
  await prisma.project.delete({ where: { id } });
  return { ok: true };
}

export async function openProject(projectId, userId) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project || project.clientId !== userId)
    throw { status: 404, message: "Not found" };
  if (project.status !== "DRAFT")
    throw { status: 400, message: "Only DRAFT→OPEN allowed" };
  return prisma.project.update({
    where: { id: projectId },
    data: { status: "OPEN" },
  });
}

export async function closeProject(projectId, user) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) throw { status: 404, message: "Not found" };
  if (!(user.role === "ADMIN" || project.clientId === user.id))
    throw { status: 403, message: "Forbidden" };
  if (project.status !== "OPEN")
    throw { status: 400, message: "Only OPEN→CLOSED allowed" };
  return prisma.project.update({
    where: { id: projectId },
    data: { status: "CLOSED" },
  });
}
