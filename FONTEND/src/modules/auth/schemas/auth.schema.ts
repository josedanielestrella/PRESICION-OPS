import z from "zod";

export const RegisterSchema = z
  .object({
    name: z.string().min(2, { message: "The name is required" }),
    lName: z.string().min(2, { message: "The last name is required" }),
    email: z.string().min(1, { message: "Email is required" }).email(),
    password: z
      .string()
      .min(6, { message: "The password is too short, min 6 characters" })
      .regex(/[A-Z]/, {
        message: "Password must contain at least one uppercase letter",
      })
      .regex(/[^A-Za-z0-9]/, {
        message: "Password must contain at least one special character",
      }),
    password_confirmation: z.string(),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "The password don't match",
    path: ["password_confirmation"],
  });

export const LoginSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }).email(),
  password: z
    .string()
    .min(6, { message: "The password is too short, min 6 characters" }),
});

export const ForgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Enter a valid email address" }),
});

export const VerifyResetTokenSchema = z.object({
  token: z
    .string()
    .min(6, { message: "Enter the verification token" })
    .max(12, { message: "Token format is invalid" }),
});

export const UpdateCurrentPasswordSchema = z
  .object({
    current_password: z.string(),
    password: z
      .string()
      .min(6, { message: "The password is too short, min 6 characters" })
      .regex(/[A-Z]/, {
        message: "Password must contain at least one uppercase letter",
      })
      .regex(/[^A-Za-z0-9]/, {
        message: "Password must contain at least one special character",
      }),
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "The passwords do not match",
    path: ["confirm_password"],
  });

export const ResetPassworSchema = z
  .object({
    password: z
      .string()
      .min(6, { message: "The password is too short, min 6 characters" })
      .regex(/[A-Z]/, {
        message: "Password must contain at least one uppercase letter",
      })
      .regex(/[^A-Za-z0-9]/, {
        message: "Password must contain at least one special character",
      }),
    password_confirmation: z.string(),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "The passwords do not match",
    path: ["password_confirmation"],
  });

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  lName: z.string(),
  email: z.string().email(),
  roles: z.array(z.string()),
});

export type User = z.infer<typeof UserSchema>;
export type RegisterType = z.infer<typeof RegisterSchema>;
export type LoginType = z.infer<typeof LoginSchema>;
export type ForgotPasswordType = z.infer<typeof ForgotPasswordSchema>;
export type VerifyResetTokenType = z.infer<typeof VerifyResetTokenSchema>;
export type ResetPasswordType = z.infer<typeof ResetPassworSchema>;
export type UpdatePasswordType = z.infer<typeof UpdateCurrentPasswordSchema>;
export type VerifyResetTokenPayload = {
  email: string;
  token: string;
};
export type ResetPasswordPayload = {
  email: string;
  token: string;
  password: string;
};
