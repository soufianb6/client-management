"use server";

import { z } from "zod";
import { auth } from "../../../auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteClientForUser, updateClientForUser } from "../data/clients";

const UpdateClientSchema = z.object({
  clientId: z.string().uuid(),
  name: z.string().min(2).max(120),
  email: z
    .string()
    .email()
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined)),
  phone: z
    .string()
    .min(6)
    .max(30)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined)),
});

const DeleteClientSchema = z.object({
  clientId: z.string().uuid(),
});

export async function updateClientAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.role !== "OWNER") throw new Error("Forbidden");

  const parsed = UpdateClientSchema.safeParse({
    clientId: formData.get("clientId"),
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
  });

  if (!parsed.success) throw new Error("Invalid input");

  const { clientId, name, email, phone } = parsed.data;

  const result = await updateClientForUser(clientId, session.user.id, {
    name,
    email,
    phone,
  });

  if (result.count === 0) throw new Error("Not found");

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/clients/${clientId}`);
}

export async function deleteClientAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.role !== "OWNER") throw new Error("Forbidden");

  const parsed = DeleteClientSchema.safeParse({
    clientId: formData.get("clientId"),
  });

  if (!parsed.success) throw new Error("Invalid input");

  const { clientId } = parsed.data;

  const result = await deleteClientForUser(clientId, session.user.id);

  if (result.count === 0) throw new Error("Not found");

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
