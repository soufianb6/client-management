import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

async function main() {
  const email = "admin@local.test"
  const password = "admin12345"

  const passwordHash = await bcrypt.hash(password, 12)

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Admin",
      role: "OWNER",
      passwordHash,
      
    },
  })

  console.log("Seeded:", { email, password })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
