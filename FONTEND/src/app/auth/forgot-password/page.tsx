import AuthCardLayout from "@/modules/auth/components/AuthCardLayout";
import ForgotPasswordForm from "@/modules/auth/components/forgot-password/ForgotPasswordForm";
import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <AuthCardLayout
      eyebrow="Password recovery"
      title="Forgot your password?"
      description="Enter your email, verify the token we send you, and create a new password without leaving this page."
      footer={
        <nav className="space-y-4">
          <Link
            className="block text-center text-sm text-slate-500 transition-colors duration-200 hover:text-[#002F49]"
            href={"login"}
          >
            Remembered your password?{" "}
            <span className="font-semibold text-[#0b4e72]">Sign in</span>
          </Link>
          <Link
            className="block text-center text-sm text-slate-500 transition-colors duration-200 hover:text-[#002F49]"
            href={"signup"}
          >
            Need an account?{" "}
            <span className="font-semibold text-[#0b4e72]">Create one</span>
          </Link>
        </nav>
      }
    >
      <ForgotPasswordForm />
    </AuthCardLayout>
  );
}
