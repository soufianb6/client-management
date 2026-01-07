"use client";

import { signOut } from "next-auth/react";

export function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      style={{ padding: "8px 12px", marginTop: "16px" }}
    >
      Logout
    </button>
  );
}
