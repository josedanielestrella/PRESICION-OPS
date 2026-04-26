"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  StickyNote,
  Users,
  FolderKanban,
  ListTodo,
  Settings,
  ChevronLeft,
  ChevronRight,
  Upload,
  FileText,
  UserPlus,
  Inbox,
} from "lucide-react";
import { useMode } from "../context/ModeContext";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  businessOnly?: boolean;
  personalOnly?: boolean;
}

const adminNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
  { label: "Tasks", href: "/dashboard/tasks", icon: <CheckSquare size={20} /> },
  { label: "Calendar", href: "/dashboard/calendar", icon: <Calendar size={20} /> },
  { label: "Notes", href: "/dashboard/notes", icon: <StickyNote size={20} /> },
  { label: "Projects", href: "/dashboard/projects", icon: <FolderKanban size={20} />, businessOnly: true },
  { label: "Clients", href: "/dashboard/clients", icon: <Users size={20} />, businessOnly: true },
  { label: "Lists", href: "/dashboard/lists", icon: <ListTodo size={20} />, personalOnly: true },
  { label: "Team", href: "/dashboard/team", icon: <UserPlus size={20} />, businessOnly: true },
  { label: "Settings", href: "/dashboard/settings", icon: <Settings size={20} /> },
];

const customerNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
  { label: "My Projects", href: "/dashboard/my-projects", icon: <FolderKanban size={20} /> },
  { label: "Upload Files", href: "/dashboard/uploads", icon: <Upload size={20} /> },
  { label: "Documents", href: "/dashboard/documents", icon: <FileText size={20} /> },
  { label: "Calendar", href: "/dashboard/calendar", icon: <Calendar size={20} /> },
  { label: "Notes", href: "/dashboard/notes", icon: <StickyNote size={20} /> },
  { label: "Settings", href: "/dashboard/settings", icon: <Settings size={20} /> },
];

interface SidebarProps {
  isAdmin: boolean;
}

export default function Sidebar({ isAdmin }: SidebarProps) {
  const pathname = usePathname();
  const { isBusiness, isPersonal } = useMode();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = isAdmin ? adminNavItems : customerNavItems;

  const filteredItems = navItems.filter((item) => {
    if (item.businessOnly && isPersonal) return false;
    if (item.personalOnly && isBusiness) return false;
    return true;
  });

  return (
    <aside
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-4rem)] bg-[#002F49] text-white transition-all duration-300 z-40 flex flex-col",
        collapsed ? "w-16" : "w-64",
        "hidden md:flex"
      )}
    >
      <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg transition-all duration-200 group",
                isActive
                  ? "bg-[#FECA39] text-[#002F49] font-semibold shadow-sm"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              )}
            >
              <span className="shrink-0">{item.icon}</span>
              {!collapsed && (
                <span className="text-sm font-medium truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-3 border-t border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>
    </aside>
  );
}
