import "server-only";
import { prisma } from "@/lib/prisma";

export async function listProjectsForClient(clientId: string, userId: string) {
  return prisma.project.findMany({
    where: {
      clientId,
      client: { userId }, // ensures the client belongs to this user
    },
    orderBy: { name: "asc" }, // since you don't have createdAt on Project
  });
}

export async function createProjectForClient(args: {
  userId: string;
  clientId: string;
  name: string;
}) {
  // Verify ownership first (prevents creating under someone else’s client)
  const client = await prisma.client.findFirst({
    where: { id: args.clientId, userId: args.userId },
    select: { id: true },
  });

  if (!client) throw new Error("Not found");

  return prisma.project.create({
    data: {
      clientId: client.id,
      name: args.name,
    },
  });
}
