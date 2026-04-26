"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { Api } from "@/shared/global/Global";

function ConfirmAccountContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    if (!token) { setStatus("error"); return; }
    Api.get(`/auth/verify-email?token=${token}`)
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  }, [token]);

  return (
    <div className="text-center">
      <h1 className="font-black text-3xl text-[#002F49] mb-4">
        {status === "loading" && "Verifying..."}
        {status === "success" && "Email Verified!"}
        {status === "error" && "Verification Failed"}
      </h1>
      <p className="text-gray-500">
        {status === "success" && "Your account is confirmed. You can now log in."}
        {status === "error" && "Invalid or expired token. Please try again."}
      </p>
    </div>
  );
}

export default function ConfirmAccountPage() {
  return (
    <Suspense fallback={<div className="text-center"><p className="text-gray-400">Loading...</p></div>}>
      <ConfirmAccountContent />
    </Suspense>
  );
}
