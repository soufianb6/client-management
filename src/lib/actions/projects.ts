"use server";

import { z } from "zod";
import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createProjectForClient } from "@/lib/data/projects";

const CreateProjectSchema = z.object({
  clientId: z.string().uuid(),
  name: z.string().min(2).max(120),
});

export async function createProjectAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.role !== "OWNER") throw new Error("Forbidden");

  const parsed = CreateProjectSchema.safeParse({
    clientId: formData.get("clientId"),
    name: formData.get("name"),
  });

  if (!parsed.success) throw new Error("Invalid input");

  const { clientId, name } = parsed.data;

  await createProjectForClient({
    userId: session.user.id,
    clientId,
    name,
  });

  // refresh client pages that show projects
  revalidatePath(`/dashboard/clients/${clientId}`);
  revalidatePath(`/dashboard/clients/${clientId}/projects`);
}
