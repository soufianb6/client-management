import NextAuth, { type DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "OWNER" | "MEMBER";
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: "OWNER" | "MEMBER";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    sub?: string; // user id
    role?: "OWNER" | "MEMBER";
  }
}
