"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ErrorMessage } from "@/shared/components/ui/ErrorMessage/ErrorMessage";
import {
  ForgotPasswordSchema,
  ForgotPasswordType,
  ResetPassworSchema,
  ResetPasswordPayload,
  ResetPasswordType,
  VerifyResetTokenSchema,
  VerifyResetTokenType,
} from "../../schemas/auth.schema";
import {
  useForgotPassword,
  useResetPassword,
  useValidateResetToken,
} from "../../hooks/auth.hook";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [savedEmail, setSavedEmail] = useState("");
  const [tokenValue, setTokenValue] = useState("");
  const [requestError, setRequestError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isTokenValid, setIsTokenValid] = useState(false);

  const emailForm = useForm<ForgotPasswordType>({
    resolver: zodResolver(ForgotPasswordSchema),
  });
  const tokenForm = useForm<VerifyResetTokenType>({
    resolver: zodResolver(VerifyResetTokenSchema),
    defaultValues: { token: "" },
  });
  const resetForm = useForm<ResetPasswordType>({
    resolver: zodResolver(ResetPassworSchema),
  });

  const { mutate: requestReset, isPending: isRequestingCode } =
    useForgotPassword();
  const { mutate: validateToken, isPending: isValidatingCode } =
    useValidateResetToken();
  const { mutate: resetPassword, isPending: isResettingPassword } =
    useResetPassword();

  const handleRequestCode = (formData: ForgotPasswordType) => {
    setRequestError("");
    setSuccessMessage("");
    setIsTokenValid(false);
    setTokenValue("");
    tokenForm.reset({ token: "" });
    resetForm.reset();

    requestReset(formData, {
      onSuccess: (data) => {
        setSavedEmail(formData.email);
        setIsCodeSent(true);
        setSuccessMessage(
          data?.message || "We sent a verification code to your email.",
        );
      },
      onError: (error: any) => {
        setRequestError(error?.message || "Failed to send verification code");
      },
    });
  };

  const handleValidateCode = (formData: VerifyResetTokenType) => {
    setRequestError("");
    setSuccessMessage("");

    const payload = {
      email: savedEmail || emailForm.getValues("email"),
      token: formData.token,
    };

    validateToken(payload, {
      onSuccess: (data) => {
        setTokenValue(formData.token);
        setIsTokenValid(true);
        setSuccessMessage(data?.message || "Verification code accepted.");
      },
      onError: (error: any) => {
        setIsTokenValid(false);
        setRequestError(error?.message || "Invalid or expired verification code");
      },
    });
  };

  const handleResetPassword = (formData: ResetPasswordType) => {
    setRequestError("");
    setSuccessMessage("");

    const payload: ResetPasswordPayload = {
      email: savedEmail || emailForm.getValues("email"),
      token: tokenValue || tokenForm.getValues("token"),
      password: formData.password,
    };

    resetPassword(payload, {
      onSuccess: (data) => {
        const message = data?.message || "Password updated successfully.";
        setSuccessMessage(message);
        toast.success(message);
        setTimeout(() => router.push("/auth/login"), 1200);
      },
      onError: (error: any) => {
        setRequestError(error?.message || "Failed to update password");
      },
    });
  };

  const handleResendCode = () => {
    const email = savedEmail || emailForm.getValues("email");
    if (!email) return;

    setRequestError("");
    setSuccessMessage("");
    setIsTokenValid(false);
    setTokenValue("");
    tokenForm.reset({ token: "" });
    resetForm.reset();

    requestReset(
      { email },
      {
        onSuccess: (data) => {
          setSuccessMessage(
            data?.message || "We sent a new verification code to your email.",
          );
        },
        onError: (error: any) => {
          setRequestError(error?.message || "Failed to resend verification code");
        },
      },
    );
  };

  const handleChangeEmail = () => {
    setIsCodeSent(false);
    setIsTokenValid(false);
    setSavedEmail("");
    setTokenValue("");
    setRequestError("");
    setSuccessMessage("");
    tokenForm.reset({ token: "" });
    resetForm.reset();
  };

  return (
    <div className="mt-8 space-y-6">
      <form
        noValidate
        onSubmit={emailForm.handleSubmit(handleRequestCode)}
        className="space-y-5"
      >
        <div className="flex flex-col gap-2.5">
          <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
            Email
          </label>

          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            disabled={isCodeSent}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)] disabled:cursor-not-allowed disabled:opacity-70"
            {...emailForm.register("email")}
          />
          {emailForm.formState.errors.email && (
            <ErrorMessage>{emailForm.formState.errors.email.message}</ErrorMessage>
          )}
        </div>

        {!isCodeSent ? (
          <input
            type="submit"
            value={isRequestingCode ? "Sending..." : "Send verification code"}
            disabled={isRequestingCode}
            className="w-full cursor-pointer rounded-2xl bg-[#002F49] px-4 py-3.5 text-base font-semibold text-white shadow-[0_18px_30px_-18px_rgba(0,47,73,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0b4e72] hover:shadow-[0_24px_42px_-18px_rgba(0,47,73,0.6)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          />
        ) : null}
      </form>

      {isCodeSent ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#002F49]">
                Verification code sent
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Enter the code we sent to{" "}
                <span className="font-medium text-slate-700">{savedEmail}</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={handleChangeEmail}
              className="shrink-0 text-sm font-semibold text-[#0b4e72] transition-colors hover:text-[#002F49]"
            >
              Change
            </button>
          </div>
        </div>
      ) : null}

      {successMessage ? (
        <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          {successMessage}
        </p>
      ) : null}

      {requestError ? <ErrorMessage>{requestError}</ErrorMessage> : null}

      {isCodeSent ? (
        <form
          noValidate
          onSubmit={tokenForm.handleSubmit(handleValidateCode)}
          className="space-y-5"
        >
          <div className="flex flex-col gap-2.5">
            <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
              Verification token
            </label>

            <input
              type="text"
              placeholder="Enter the code from your email"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base tracking-[0.18em] text-slate-800 uppercase shadow-sm outline-none transition-all duration-200 placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)]"
              {...tokenForm.register("token")}
            />
            {tokenForm.formState.errors.token && (
              <ErrorMessage>{tokenForm.formState.errors.token.message}</ErrorMessage>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="submit"
              disabled={isValidatingCode}
              className="w-full rounded-2xl bg-[#002F49] px-4 py-3.5 text-base font-semibold text-white shadow-[0_18px_30px_-18px_rgba(0,47,73,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0b4e72] hover:shadow-[0_24px_42px_-18px_rgba(0,47,73,0.6)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {isValidatingCode ? "Validating..." : "Validate token"}
            </button>

            <button
              type="button"
              onClick={handleResendCode}
              disabled={isRequestingCode}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {isRequestingCode ? "Sending..." : "Resend token"}
            </button>
          </div>
        </form>
      ) : null}

      {isTokenValid ? (
        <form
          noValidate
          onSubmit={resetForm.handleSubmit(handleResetPassword)}
          className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-5"
        >
          <div className="flex flex-col gap-2.5">
            <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
              New password
            </label>

            <input
              type="password"
              placeholder="Enter your new password"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)]"
              {...resetForm.register("password")}
            />
            {resetForm.formState.errors.password && (
              <ErrorMessage>{resetForm.formState.errors.password.message}</ErrorMessage>
            )}
          </div>

          <div className="flex flex-col gap-2.5">
            <label className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002F49]">
              Confirm new password
            </label>

            <input
              type="password"
              placeholder="Confirm your new password"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#0b4e72] focus:bg-white focus:shadow-[0_0_0_4px_rgba(11,78,114,0.12)]"
              {...resetForm.register("password_confirmation")}
            />
            {resetForm.formState.errors.password_confirmation && (
              <ErrorMessage>
                {resetForm.formState.errors.password_confirmation.message}
              </ErrorMessage>
            )}
          </div>

          <button
            type="submit"
            disabled={isResettingPassword}
            className="w-full rounded-2xl bg-[#002F49] px-4 py-3.5 text-base font-semibold text-white shadow-[0_18px_30px_-18px_rgba(0,47,73,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0b4e72] hover:shadow-[0_24px_42px_-18px_rgba(0,47,73,0.6)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {isResettingPassword ? "Updating..." : "Update password"}
          </button>
        </form>
      ) : null}
    </div>
  );
}
