import { prisma } from "@/lib/prisma";

export default async function Home() {
  const clientCount = await prisma.client.count();

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Clients in DB: {clientCount}</h1>
    </main>
  );
}
