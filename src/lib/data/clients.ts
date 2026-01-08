import "server-only";
import { prisma } from "@/lib/prisma";

export async function getClientByIdForUser(clientId: string, userId: string) {
  return prisma.client.findFirst({
    where: { id: clientId, userId },
  });
}

export async function deleteClientForUser(clientId: string, userId: string) {
  return prisma.client.deleteMany({
    where: { id: clientId, userId },
  });
}

export async function updateClientForUser(
  clientId: string,
  userId: string,
  data: { name: string; email?: string | null; phone?: string | null }
) {
  // Update only if owned by this user
  const updated = await prisma.client.updateMany({
    where: { id: clientId, userId },
    data,
  });

  return updated; // { count: number }
}
