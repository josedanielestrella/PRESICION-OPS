"use client";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { RegisterSchema, RegisterType } from "../../schemas/auth.schema";
import { useCreateAccount } from "../../hooks/auth.hook";
import { ErrorMessage } from "@/shared/components/ui/ErrorMessage/ErrorMessage";
import { toast } from "react-toastify";

export default function SignupForm() {
  const [requestError, setRequestError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterType>({ resolver: zodResolver(RegisterSchema) });

  const { mutate: submitRegister, isPending } = useCreateAccount();

  const handleRegister = (formData: RegisterType) => {
    setRequestError("");
    setSuccessMessage("");
    submitRegister(formData, {
      onSuccess: (data) => {
        const message =
          data?.message || "Account created. Please check your email to verify.";
        setSuccessMessage(message);
        toast.success(message);
      },
      onError: (error: any) => {
        setRequestError(error?.message || "Failed to create account");
        toast.error(error?.message || "Failed to create account");
      },
    });
  };

  return (
    <form
      className="mt-8 space-y-6"
      noValidate
      onSubmit={handleSubmit(handleRegister)}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2.5">
          <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
            Name
          </label>
          <input
            type="text"
            placeholder="First name"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)]"
            {...register("name")}
          />
          {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
        </div>

        <div className="flex flex-col gap-2.5">
          <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
            Last name
          </label>
          <input
            type="text"
            placeholder="Last name"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)]"
            {...register("lName")}
          />
          {errors.lName && <ErrorMessage>{errors.lName.message}</ErrorMessage>}
        </div>
      </div>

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
          {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
        </div>

        <div className="flex flex-col gap-2.5">
          <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
            Password
          </label>
          <input
            type="password"
            placeholder="Create a password"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)]"
            {...register("password")}
          />
          {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
        </div>

        <div className="flex flex-col gap-2.5">
          <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
            Confirm password
          </label>
          <input
            id="password_confirmation"
            type="password"
            placeholder="Confirm your password"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)]"
            {...register("password_confirmation")}
          />
          {errors.password_confirmation && (
            <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
          )}
        </div>
      </div>

      {successMessage ? (
        <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          {successMessage}
        </p>
      ) : null}

      {requestError ? <ErrorMessage>{requestError}</ErrorMessage> : null}

      <input
        type="submit"
        value={isPending ? "Creating..." : "Create account"}
        disabled={isPending}
        className="w-full cursor-pointer rounded-2xl bg-[#002F49] px-4 py-3.5 text-base font-semibold text-white shadow-[0_18px_30px_-18px_rgba(0,47,73,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0b4e72] hover:shadow-[0_24px_42px_-18px_rgba(0,47,73,0.6)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      />
    </form>
  );
}
