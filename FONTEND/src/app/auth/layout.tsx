import { verifySession } from "@/shared/auth/dal";
import { redirect } from "next/navigation";

export default async function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await verifySession().catch(() => null);

  if (session?.isAuth) {
    redirect("/dashboard");
  }

  return <div className="min-h-screen bg-white">{children}</div>;
}
