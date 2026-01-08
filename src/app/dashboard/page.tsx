import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { LogoutButton } from "./LogoutButton";
import { createClient } from "./actions";
import Link from "next/link";
export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const clients = await prisma.client.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main style={{ padding: 24 }}>
      <h1>Dashboard</h1>

      <p>Logged in as: {session.user.email}</p>
      <p>Role: {session.user.role}</p>
      <LogoutButton />

      <hr style={{ margin: "16px 0" }} />

      <h2>Your clients</h2>
        {session.user.role === "OWNER" ? (
  <>
    <h3>Create client</h3>
    <form action={createClient} style={{ display: "grid", gap: 8, maxWidth: 360 }}>
      <input name="name" placeholder="Client name" required />
      <input name="email" placeholder="Email (optional)" />
      <input name="phone" placeholder="Phone (optional)" />
      <button type="submit">Add client</button>
    </form>

    <hr style={{ margin: "16px 0" }} />
</>
    ) : (
        <p>You don’t have permission to create clients.</p>
    )}

      {clients.length === 0 ? (
        <p>No clients yet.</p>
      ) : (
        <ul>
          {clients.map((c) => (
            <li key={c.id}>
        <Link
          href={`/dashboard/clients/${c.id}`}
          className="underline underline-offset-4"
        >
          {c.name}
         </Link>
              {c.email ? ` — ${c.email}` : ""}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
