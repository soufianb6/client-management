"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { useState } from "react";

export default function SignInTest() {
  const { data: session, status } = useSession();
  const [email, setEmail] = useState("test@test.com");
  const [password, setPassword] = useState("test1234");
  const [result, setResult] = useState<any>(null); // 👈 add this

  return (
    <div style={{ padding: 24, display: "grid", gap: 12, maxWidth: 420 }}>
      <h1>Sign-in Test</h1>

      <div>Status: <b>{status}</b></div>

      <div>
        <b>signIn() result:</b>
        <pre>{JSON.stringify(result, null, 2)}</pre>
      </div>

      <pre>{JSON.stringify(session, null, 2)}</pre>

      {/* inputs stay the same */}

      <button
        style={{ padding: 10 }}
        onClick={async () => {
          const res = await signIn("credentials", {
            email,
            password,
            redirect: false,
          });
          setResult(res); // 👈 show it on the page
        }}
      >
        Sign in (credentials)
      </button>

      <button style={{ padding: 10 }} onClick={() => signOut({ redirect: false })}>
        Sign out
      </button>
    </div>
  );
}
