import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  // If already logged in, don't show login page
  const session = await auth();
  if (session) redirect("/dashboard");

  return (
    <main style={{ padding: 24, maxWidth: 420 }}>
      <h1>Login</h1>
      <LoginForm />
    </main>
  );
}
