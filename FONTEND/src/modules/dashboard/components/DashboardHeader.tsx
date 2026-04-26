"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  Briefcase,
  Heart,
  LogOut,
  Settings,
  User,
  LayoutDashboard,
  CheckSquare,
  Calendar,
  StickyNote,
  FolderKanban,
  Users,
  ListTodo,
  Upload,
  Bell,
  CheckCheck,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMode } from "../context/ModeContext";
import { Api } from "@/shared/global/Global";
import { DashboardService } from "../services/dashboard.service";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
  user: {
    name: string;
    lName: string;
    email: string;
    avatar?: string;
  };
  isAdmin: boolean;
}

export default function DashboardHeader({
  user,
  isAdmin,
}: DashboardHeaderProps) {
  const { mode, toggleMode, isBusiness } = useMode();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const router = useRouter();

  const fetchNotifications = useCallback(async () => {
    try {
      const [notifs, countRes] = await Promise.all([
        DashboardService.getNotifications(),
        DashboardService.getUnreadCount(),
      ]);
      setNotifications(notifs || []);
      setUnreadCount(countRes?.count || 0);
    } catch {}
  }, []);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  const handleMarkAllRead = async () => {
    await DashboardService.markAllNotificationsRead();
    fetchNotifications();
  };

  const handleNotifClick = async (notif: any) => {
    if (!notif.isRead) {
      await DashboardService.markNotificationRead(notif.id);
    }
    setNotifOpen(false);
    if (notif.link) router.push(notif.link);
    fetchNotifications();
  };

  const handleLogout = async () => {
    try {
      await Api.post("/auth/logout");
    } catch {}
    router.push("/auth/login");
  };

  const adminMobileNav = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: <LayoutDashboard size={18} />,
    },
    {
      label: "Tasks",
      href: "/dashboard/tasks",
      icon: <CheckSquare size={18} />,
    },
    {
      label: "Calendar",
      href: "/dashboard/calendar",
      icon: <Calendar size={18} />,
    },
    {
      label: "Notes",
      href: "/dashboard/notes",
      icon: <StickyNote size={18} />,
    },
    ...(isBusiness
      ? [
          {
            label: "Projects",
            href: "/dashboard/projects",
            icon: <FolderKanban size={18} />,
          },
          {
            label: "Clients",
            href: "/dashboard/clients",
            icon: <Users size={18} />,
          },
        ]
      : [
          {
            label: "Lists",
            href: "/dashboard/lists",
            icon: <ListTodo size={18} />,
          },
        ]),
    {
      label: "Settings",
      href: "/dashboard/settings",
      icon: <Settings size={18} />,
    },
  ];

  const customerMobileNav = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: <LayoutDashboard size={18} />,
    },
    {
      label: "My Projects",
      href: "/dashboard/my-projects",
      icon: <FolderKanban size={18} />,
    },
    {
      label: "Upload Files",
      href: "/dashboard/uploads",
      icon: <Upload size={18} />,
    },
    {
      label: "Calendar",
      href: "/dashboard/calendar",
      icon: <Calendar size={18} />,
    },
    {
      label: "Notes",
      href: "/dashboard/notes",
      icon: <StickyNote size={18} />,
    },
    {
      label: "Settings",
      href: "/dashboard/settings",
      icon: <Settings size={18} />,
    },
  ];

  const mobileNavItems = isAdmin ? adminMobileNav : customerMobileNav;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-16 bg-[#002F49] z-50 flex items-center justify-between px-4 md:px-6">
        {/* Left: Logo + Mobile menu */}
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <Link href="/dashboard" className="flex items-center gap-3">
            <img src="/Logo.png" alt="Precision Ops" className="h-11 w-auto" />
          </Link>
        </div>

        {/* Center: Mode Toggle (Admin only) */}
        {isAdmin && (
          <div className="flex items-center gap-3 bg-white/10 rounded-full px-4 py-2 border border-white/20">
            <div
              className={cn(
                "flex items-center gap-1.5 transition-colors",
                isBusiness ? "text-[#FECA39] font-semibold" : "text-white/50",
              )}
            >
              <Briefcase size={16} />
              <span className="text-xs hidden sm:block">Business</span>
            </div>
            <Switch checked={!isBusiness} onCheckedChange={toggleMode} />
            <div
              className={cn(
                "flex items-center gap-1.5 transition-colors",
                !isBusiness ? "text-[#FECA39] font-semibold" : "text-white/50",
              )}
            >
              <Heart size={16} />
              <span className="text-xs hidden sm:block">Personal</span>
            </div>
          </div>
        )}

        {!isAdmin && (
          <div className="text-white/70 text-sm font-medium hidden sm:block">
            Client Portal
          </div>
        )}

        {/* Right: Notifications + User menu */}
        <div className="flex items-center gap-2">
          {/* Notification Bell */}
          <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
            <DropdownMenuTrigger className="p-2 rounded-lg hover:bg-white/10 outline-none relative">
              <Bell size={20} className="text-white" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 max-h-96 overflow-y-auto p-0">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <p className="text-sm font-semibold text-[#002F49]">Notifications</p>
                {unreadCount > 0 && (
                  <button onClick={handleMarkAllRead} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                    <CheckCheck size={12} /> Mark all read
                  </button>
                )}
              </div>
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-gray-400 text-sm">No notifications</div>
              ) : (
                notifications.slice(0, 15).map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => handleNotifClick(notif)}
                    className={cn(
                      "px-4 py-3 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors",
                      !notif.isRead && "bg-blue-50/50"
                    )}
                  >
                    <div className="flex items-start gap-2">
                      {!notif.isRead && <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 shrink-0" />}
                      <div className="flex-1 min-w-0">
                        <p className={cn("text-sm", !notif.isRead ? "font-semibold text-gray-800" : "text-gray-600")}>
                          {notif.title}
                        </p>
                        {notif.message && <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{notif.message}</p>}
                        <p className="text-[10px] text-gray-300 mt-1">
                          {new Date(notif.createdAt).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 p-1 rounded-lg hover:bg-white/10 outline-none">
              <Avatar className="h-9 w-9">
                {user.avatar && <AvatarImage src={user.avatar} />}
                <AvatarFallback className="text-xs bg-[#FECA39] text-[#002F49] font-bold">
                  {user.name?.[0]}
                  {user.lName?.[0]}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium text-white hidden md:block">
                {user.name}
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium">
                  {user.name} {user.lName}
                </p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <User size={14} /> Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Settings size={14} /> Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleLogout}
                className="text-red-600 cursor-pointer"
              >
                <LogOut size={14} className="mr-2" /> Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 bg-white z-40 md:hidden overflow-y-auto">
          <nav className="p-4 space-y-1">
            {mobileNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              >
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
