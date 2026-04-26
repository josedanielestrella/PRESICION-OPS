"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Api } from "@/shared/global/Global";
import { ModeProvider } from "@/modules/dashboard/context/ModeContext";
import DashboardHeader from "@/modules/dashboard/components/DashboardHeader";
import Sidebar from "@/modules/dashboard/components/Sidebar";

interface UserData {
  id: string;
  name: string;
  lName: string;
  email: string;
  avatar?: string;
  roles: string[];
  preferredMode: "BUSINESS" | "PERSONAL";
  subscriptionStatus?: string;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await Api.get("/auth/profile");
        setUser(data);
      } catch {
        router.push("/auth/login");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#002F49] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const isAdmin = user.roles?.includes("ADMIN");

  return (
    <ModeProvider initialMode={user.preferredMode} user={user}>
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader user={user} isAdmin={isAdmin} />
        <Sidebar isAdmin={isAdmin} />
        <main className="pt-16 md:pl-64 min-h-screen transition-all duration-300">
          <div className="p-4 md:p-6 w-full">{children}</div>
        </main>
      </div>
    </ModeProvider>
  );
}
