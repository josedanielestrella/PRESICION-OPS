import { headers } from "next/headers";
import { cache } from "react";
import { Api } from "../global/Global";
import { UserSchema } from "@/modules/auth/schemas/auth.schema";
import { redirect } from "next/navigation";
import { handleAxiosError } from "../utils/axios-error.util";

export const verifySession = cache(async () => {
  try {
    const headersList = await headers();
    const cookieHeader = headersList.get("cookie") || "";
    const { data } = await Api.get("/auth/profile", {
      headers: { Cookie: cookieHeader },
      withCredentials: true,
    });

    const result = UserSchema.safeParse(data);
    if (!result.success) {
      redirect("/auth/login");
    }

    return {
      user: result.data,
      isAuth: true,
    };
  } catch (error) {
    handleAxiosError(error);
    redirect("/auth/login");
  }
});
