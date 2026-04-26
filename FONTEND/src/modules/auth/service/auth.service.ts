import { Api } from "@/shared/global/Global";
import {
  ForgotPasswordType,
  LoginType,
  RegisterType,
  ResetPasswordPayload,
  VerifyResetTokenPayload,
} from "../schemas/auth.schema";
import { handleAxiosError } from "@/shared/utils/axios-error.util";

export class AuthService {
  static async createAccount(formData: RegisterType) {
    try {
      const { password_confirmation, ...restData } = formData;
      const { data } = await Api.post("/auth/signup", restData, {
        withCredentials: true,
      });
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async login(formData: LoginType) {
    try {
      const { data } = await Api.post("/auth/login", formData, {
        withCredentials: true,
      });
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async forgotPassword(formData: ForgotPasswordType) {
    try {
      const { data } = await Api.post("/auth/forgot-password", formData, {
        withCredentials: true,
      });
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async validateResetToken(formData: VerifyResetTokenPayload) {
    try {
      const { data } = await Api.post("/auth/reset-password/validate", formData, {
        withCredentials: true,
      });
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async resetPassword(formData: ResetPasswordPayload) {
    try {
      const { data } = await Api.post("/auth/reset-password", formData, {
        withCredentials: true,
      });
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }
}
