import { useMutation } from "@tanstack/react-query";
import {
  ForgotPasswordType,
  LoginType,
  RegisterType,
  ResetPasswordPayload,
  VerifyResetTokenPayload,
} from "../schemas/auth.schema";
import { AuthService } from "../service/auth.service";

export const useLogin = () => {
  return useMutation({
    mutationKey: ["auth", "register"],
    mutationFn: (formData: LoginType) => AuthService.login(formData),
  });
};

export const useCreateAccount = () => {
  return useMutation({
    mutationKey: ["auth", "register"],
    mutationFn: (formData: RegisterType) => AuthService.createAccount(formData),
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationKey: ["auth", "forgot-password"],
    mutationFn: (formData: ForgotPasswordType) =>
      AuthService.forgotPassword(formData),
  });
};

export const useValidateResetToken = () => {
  return useMutation({
    mutationKey: ["auth", "validate-reset-token"],
    mutationFn: (formData: VerifyResetTokenPayload) =>
      AuthService.validateResetToken(formData),
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationKey: ["auth", "reset-password"],
    mutationFn: (formData: ResetPasswordPayload) =>
      AuthService.resetPassword(formData),
  });
};
