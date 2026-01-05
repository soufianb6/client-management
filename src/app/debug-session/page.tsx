"use client";

import { useSession } from "next-auth/react";
import { useEffect } from "react";

export default function DebugSessionPage() {
  const { data: session, status } = useSession();

  useEffect(() => {
    console.log("DEBUG useSession status:", status);
    console.log("DEBUG session:", session);
  }, [status, session]);

  return (
    <div style={{ padding: 24 }}>
      <h1>Debug Session</h1>
      <p>Status: <b>{status}</b></p>
      <pre>{JSON.stringify(session, null, 2)}</pre>
    </div>
  );
}
