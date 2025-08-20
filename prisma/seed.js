import {
  PrismaClient,
  Role,
  ProjectStatus
} from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding...");
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      fullName: "Admin",
      email: "admin@example.com",
      password: await bcrypt.hash("admin123", 10),
      role: Role.ADMIN,
    },
  });

  const client1 = await prisma.user.upsert({
    where: { email: "client1@example.com" },
    update: {},
    create: {
      fullName: "Acme Client",
      email: "client1@example.com",
      password: await bcrypt.hash("secret123", 10),
      role: Role.CLIENT,
    },
  });

  const client2 = await prisma.user.upsert({
    where: { email: "client2@example.com" },
    update: {},
    create: {
      fullName: "Globex Client",
      email: "client2@example.com",
      password: await bcrypt.hash("secret123", 10),
      role: Role.CLIENT,
    },
  });

  const freelancer1 = await prisma.user.upsert({
    where: { email: "freelancer1@example.com" },
    update: {},
    create: {
      fullName: "Jane Dev",
      email: "freelancer1@example.com",
      password: await bcrypt.hash("secret123", 10),
      role: Role.FREELANCER,
    },
  });

  const freelancer2 = await prisma.user.upsert({
    where: { email: "freelancer2@example.com" },
    update: {},
    create: {
      fullName: "John Coder",
      email: "freelancer2@example.com",
      password: await bcrypt.hash("secret123", 10),
      role: Role.FREELANCER,
    },
  });

  const p1 = await prisma.project.create({
    data: {
      clientId: client1.id,
      title: "Marketing Landing Page",
      description: "Design and build a responsive landing page.",
      budgetMin: 300,
      budgetMax: 800,
      status: ProjectStatus.OPEN,
    },
  });

  const p2 = await prisma.project.create({
    data: {
      clientId: client1.id,
      title: "Simple API",
      description: "Create a simple REST API with tests.",
      budgetMin: 500,
      budgetMax: 1200,
      status: ProjectStatus.DRAFT,
    },
  });

  const p3 = await prisma.project.create({
    data: {
      clientId: client2.id,
      title: "React Dashboard",
      description: "Dashboard with charts and auth.",
      budgetMin: 1000,
      budgetMax: 2000,
      status: ProjectStatus.CLOSED,
    },
  });

  await prisma.application.create({
    data: {
      projectId: p1.id,
      freelancerId: freelancer1.id,
      coverLetter: "I'd love to help with your landing page.",
      bidAmount: 600,
    },
  });

  console.log("Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
