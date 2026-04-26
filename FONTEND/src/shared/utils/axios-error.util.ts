import axios, { AxiosError } from "axios";

type ApiErrorResponse = {
  message?: string | string[];
  error?: string;
  statusCode?: number;
};

export function handleAxiosError(error: unknown): never {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;

    // Mensaje desde backend (NestJS, Express, etc.)
    const message =
      axiosError.response?.data?.message ??
      axiosError.response?.data?.error ??
      axiosError.message ??
      "Request failed";

    throw new Error(Array.isArray(message) ? message.join(", ") : message);
  }

  // Error no-Axios
  if (error instanceof Error) {
    throw new Error(error.message);
  }

  throw new Error("Unexpected error occurred");
}
