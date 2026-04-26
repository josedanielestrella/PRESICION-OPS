import SignupForm from "@/modules/auth/components/signup/SignUpForm";
import AuthCardLayout from "@/modules/auth/components/AuthCardLayout";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tudelu - Create Account",
};

export default function RegisterPage() {
  return (
    <AuthCardLayout
      eyebrow="Create account"
      title="Join Precision Ops"
      description="Set up your account to start managing work, projects, and daily operations from one place."
      footer={
        <nav className="space-y-4">
          <Link
            className="block text-center text-sm text-slate-500 transition-colors duration-200 hover:text-[#002F49]"
            href={"login"}
          >
            Already have an account?{" "}
            <span className="font-semibold text-[#0b4e72]">Sign in</span>
          </Link>
        </nav>
      }
    >
      <SignupForm />
    </AuthCardLayout>
  );
}
