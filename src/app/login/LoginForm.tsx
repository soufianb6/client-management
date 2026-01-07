"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false, // we handle redirect manually to show errors
      callbackUrl: "/dashboard",
    });

    setLoading(false);

    // res can be undefined in edge cases; handle safely
    if (!res) {
      setError("Something went wrong. Please try again.");
      return;
    }

    if (res.error) {
      setError("Invalid email or password.");
      return;
    }

    // If successful, go to dashboard
    window.location.href = res.url ?? "/dashboard";
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: 8 }}
          required
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: 8 }}
          required
        />
      </label>

      <button type="submit" disabled={loading} style={{ padding: "8px 12px" }}>
        {loading ? "Signing in..." : "Sign in"}
      </button>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </form>
  );
}
