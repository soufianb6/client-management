import { auth } from "../../../../../../auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getClientByIdForUser } from "@/lib/data/clients";
import { listProjectsForClient } from "@/lib/data/projects";
import { createProjectAction } from "@/lib/actions/projects";

export default async function ClientProjectsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: clientId } = await params;

  const session = await auth();
  if (!session?.user) redirect("/login");

  const client = await getClientByIdForUser(clientId, session.user.id);
  if (!client) redirect("/dashboard");

  const projects = await listProjectsForClient(clientId, session.user.id);
  const isOwner = session.user.role === "OWNER";

  return (
    <main className="space-y-6">
      <div className="space-y-1">
        <Link href={`/dashboard/clients/${clientId}`} className="underline">
          ← Back to client
        </Link>
        <h1 className="text-xl font-semibold">{client.name} — Projects</h1>
      </div>

      {isOwner ? (
        <section className="rounded-xl border p-4 space-y-3">
          <h2 className="font-medium">Create project</h2>
          <form action={createProjectAction} className="flex gap-2">
            <input type="hidden" name="clientId" value={clientId} />
            <input
              name="name"
              placeholder="Project name"
              className="flex-1 rounded-md border px-3 py-2"
              required
            />
            <button className="rounded-md bg-black text-white px-3 py-2">
              Add
            </button>
          </form>
        </section>
      ) : (
        <p className="text-sm text-muted-foreground">
          You don’t have permission to create projects.
        </p>
      )}

      <section className="rounded-xl border p-4">
        <h2 className="font-medium mb-3">Projects</h2>

        {projects.length === 0 ? (
          <p className="text-sm text-muted-foreground">No projects yet.</p>
        ) : (
          <ul className="space-y-2">
            {projects.map((p) => (
              <li key={p.id} className="flex items-center justify-between">
                <span>{p.name}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
