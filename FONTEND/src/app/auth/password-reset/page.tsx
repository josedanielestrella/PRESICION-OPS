import { redirect } from "next/navigation";

export default function PasswordResetPage() {
  redirect("/auth/forgot-password");
}
