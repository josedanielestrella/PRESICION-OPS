import { redirect } from "next/navigation";

export default async function LoginSuccessPage() {
  redirect("/dashboard");
}
