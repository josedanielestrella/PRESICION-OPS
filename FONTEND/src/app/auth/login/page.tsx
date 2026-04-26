import LoginForm from "@/modules/auth/components/login/LoginForm";
import AuthCardLayout from "@/modules/auth/components/AuthCardLayout";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tudelu - Login to Tudelu",
};

export default function LoginPage() {
  return (
    <AuthCardLayout
      eyebrow="Welcome back"
      title="Sign in"
      description="Secure access to your workspace with a clean, focused sign-in experience."
      footer={
        <nav className="space-y-4">
          <Link
            className="block text-center text-sm text-slate-500 transition-colors duration-200 hover:text-[#002F49]"
            href={"signup"}
          >
            Don&apos;t have an account yet?{" "}
            <span className="font-semibold text-[#0b4e72]">Create one</span>
          </Link>
          <Link
            className="block text-center text-sm text-slate-500 transition-colors duration-200 hover:text-[#002F49]"
            href={"forgot-password"}
          >
            Did you forget your password?{" "}
            <span className="font-semibold text-[#0b4e72]">Reset it here</span>
          </Link>
        </nav>
      }
    >
      <LoginForm />
    </AuthCardLayout>
  );
}
