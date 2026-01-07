"use server";

import { auth } from "../../../auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const createClientSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
});

export async function createClient(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  // OWNER-only
  if (session.user.role !== "OWNER") throw new Error("Forbidden");

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
  };

  const parsed = createClientSchema.safeParse(raw);
  if (!parsed.success) {
    // Keep it simple for now:
    throw new Error(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  const { name, email, phone } = parsed.data;

  await prisma.client.create({
    data: {
      name,
      email: email || null,
      phone: phone || null,
      userId: session.user.id,
    },
  });

  // Refresh the dashboard list
  revalidatePath("/dashboard");
}
