"use client";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { LoginSchema, LoginType } from "../../schemas/auth.schema";
import { useLogin } from "../../hooks/auth.hook";

export default function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginType>({ resolver: zodResolver(LoginSchema) });
  const { mutate: loginRequest, isPending } = useLogin();

  const handleLogin = (formData: LoginType) => {
    loginRequest(formData, {
      onSuccess: () => {
        toast.success("Welcome back!");
        router.push("/dashboard");
      },
      onError: (error: any) => {
        toast.error(error?.response?.data?.message || "Invalid credentials");
      },
    });
  };

  const handleGoogleLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
  };

  return (
    <form
      className="mt-8 space-y-6"
      noValidate
      onSubmit={handleSubmit(handleLogin)}
    >
      <div className="grid gap-5">
        <div className="flex flex-col gap-2.5">
          <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
            Email
          </label>

          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)]"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm font-medium text-rose-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2.5">
          <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)]"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-sm font-medium text-rose-500">
              {errors.password.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-4 pt-1">
        <input
          type="submit"
          value="Sign In"
          className="w-full cursor-pointer rounded-2xl bg-[#002F49] px-4 py-3.5 text-base font-semibold text-white shadow-[0_18px_30px_-18px_rgba(0,47,73,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0b4e72] hover:shadow-[0_24px_42px_-18px_rgba(0,47,73,0.6)]"
        />

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            or
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="group flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md"
        >
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="Google"
            className="h-5 w-5"
          />
          <span className="font-semibold">Sign in with Google</span>
        </button>
      </div>
    </form>
  );
}
