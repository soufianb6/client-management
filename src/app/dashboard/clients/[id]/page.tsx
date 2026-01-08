import { auth } from "../../../../../auth";
import { redirect } from "next/navigation";
import { getClientByIdForUser } from "@/lib/data/clients";
import { deleteClientAction, updateClientAction } from "@/lib/actions/clients";
import { ConfirmSubmitButton } from "@/app/components/ConfirmSubmitButton";
import { FormSubmitButton } from "@/app/components/FormSubmitButton";

export default async function ClientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect("/login");

  // Ownership enforced here (server truth)
  const client = await getClientByIdForUser(id, session.user.id);
  if (!client) redirect("/dashboard");

  const isOwner = session.user.role === "OWNER";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">{client.name}</h1>
        <p className="text-sm text-muted-foreground">Client profile</p>
      </div>

      <div className="rounded-xl border p-4 space-y-4">
        <h2 className="font-medium">Edit client</h2>

        <form action={updateClientAction} className="space-y-3">
          <input type="hidden" name="clientId" value={client.id} />

          <div className="space-y-1">
            <label className="text-sm">Name</label>
            <input
              name="name"
              defaultValue={client.name}
              className="w-full rounded-md border px-3 py-2"
              disabled={!isOwner}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm">Email</label>
            <input
              name="email"
              defaultValue={client.email ?? ""}
              className="w-full rounded-md border px-3 py-2"
              disabled={!isOwner}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm">Phone</label>
            <input
              name="phone"
              defaultValue={client.phone ?? ""}
              className="w-full rounded-md border px-3 py-2"
              disabled={!isOwner}
            />
          </div>

          <FormSubmitButton
            
            className="rounded-md bg-black text-white px-3 py-2 disabled:opacity-50"
            disabled={!isOwner}
          >
            Save changes
          </FormSubmitButton>
        </form>
      </div>

      <div className="rounded-xl border p-4">
        <h2 className="font-medium mb-3">Danger zone</h2>

        <form action={deleteClientAction}>
          <input type="hidden" name="clientId" value={client.id} />
          <ConfirmSubmitButton
            message="Are you sure you want to delete this client? This action cannot be undone."
            className="rounded-md bg-red-600 text-white px-3 py-2 disabled:opacity-50"
            disabled={!isOwner}
          >
            Delete client
            </ConfirmSubmitButton>
        </form>
      </div>
    </div>
  );
}
