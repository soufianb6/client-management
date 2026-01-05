import { prisma } from "@/lib/prisma";
import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
export const { handlers, signIn, signOut, auth} = NextAuth({
  // Configure one or more authentication providers
  adapter: PrismaAdapter(prisma),
  providers: [
    Credentials({
      credentials:{
        email:{ label: "Email", type: "email" },
        password:{ label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = typeof credentials?.email === "string" ? credentials.email : null
        const password =
          typeof credentials?.password === "string" ? credentials.password : null

        console.log("authorize email:", email)

        if (!email || !password) return null

        const user = await prisma.user.findUnique({
          where: { email },
        })

        if (!user?.passwordHash) return null

        const ok = await bcrypt.compare(password, user.passwordHash)
        if (!ok) return null

        console.log("authorize success user:", user.id)
        console.log("authorize input:", { email, hasPassword: !!password })
        console.log("user found?", !!user)
        console.log("password ok?", ok)

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      },

    })
  ]
});