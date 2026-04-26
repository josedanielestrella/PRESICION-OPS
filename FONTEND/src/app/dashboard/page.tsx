"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckSquare,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Clock,
  Briefcase,
  Heart,
  FolderKanban,
  Upload,
  FileText,
} from "lucide-react";
import { useMode } from "@/modules/dashboard/context/ModeContext";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Badge } from "@/components/ui/badge";
import QuickAddButton from "@/modules/dashboard/components/QuickAddButton";
import { cn } from "@/lib/utils";

// ---- Admin Dashboard ----
function AdminDashboard() {
  const { mode, isBusiness } = useMode();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    DashboardService.getDashboard(mode).then((res) => {
      setData(res);
      setLoading(false);
    });
  }, [mode]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-64 bg-gray-200 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-gray-200 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const stats = data?.stats;

  const priorityVariant = (p: string) => {
    const map: Record<string, "danger" | "warning" | "secondary" | "default"> = {
      URGENT: "danger", HIGH: "warning", MEDIUM: "secondary", LOW: "default",
    };
    return map[p] || "secondary";
  };

  const statusColor = (s: string) => {
    const map: Record<string, string> = { TODO: "bg-gray-400", IN_PROGRESS: "bg-blue-500", DONE: "bg-green-500" };
    return map[s] || "bg-gray-400";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#002F49]">
            {isBusiness ? "Business Dashboard" : "Personal Dashboard"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {isBusiness ? "Manage your clients, projects, and tasks" : "Organize your personal life, family, and goals"}
          </p>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold",
          isBusiness ? "bg-[#002F49]/10 text-[#002F49]" : "bg-pink-100 text-pink-700"
        )}>
          {isBusiness ? <Briefcase size={14} /> : <Heart size={14} />}
          {isBusiness ? "Business Mode" : "Personal Mode"}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500 font-medium">Total Tasks</span>
            <div className="p-2 bg-blue-50 rounded-lg"><CheckSquare size={18} className="text-blue-600" /></div>
          </div>
          <p className="text-3xl font-bold text-[#002F49]">{stats?.totalTasks || 0}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500 font-medium">Overdue</span>
            <div className="p-2 bg-red-50 rounded-lg"><AlertTriangle size={18} className="text-red-600" /></div>
          </div>
          <p className="text-3xl font-bold text-red-600">{stats?.overdueTasks || 0}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500 font-medium">Completed</span>
            <div className="p-2 bg-green-50 rounded-lg"><CheckCircle2 size={18} className="text-green-600" /></div>
          </div>
          <p className="text-3xl font-bold text-green-600">{stats?.completedTasks || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Priorities */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#002F49]">Today&apos;s Priorities</h2>
            <Link href="/dashboard/tasks" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {data?.recentTasks?.length ? (
            <div className="space-y-3">
              {data.recentTasks.map((task: any) => (
                <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={cn("w-2 h-2 rounded-full shrink-0", statusColor(task.status))} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {task.client && <span className="text-xs text-gray-400">{task.client.name}</span>}
                      {task.dueDate && (
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock size={10} /> {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                  <Badge variant={priorityVariant(task.priority)} className="text-[10px]">{task.priority}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 text-center py-8">No tasks yet. Create your first one!</p>
          )}
        </div>

        {/* Today's Schedule */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#002F49]">Today&apos;s Schedule</h2>
            <Link href="/dashboard/calendar" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              View calendar <ArrowRight size={14} />
            </Link>
          </div>
          {data?.todayEvents?.length ? (
            <div className="space-y-3">
              {data.todayEvents.map((event: any) => (
                <div key={event.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-1 h-10 rounded-full shrink-0" style={{ backgroundColor: event.color || "#3B82F6" }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{event.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(event.startDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      {event.endDate && ` - ${new Date(event.endDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`}
                    </p>
                  </div>
                  <Badge variant="secondary" className="text-[10px]">{event.eventType}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 text-center py-8">No events scheduled for today</p>
          )}
        </div>
      </div>

      <QuickAddButton />
    </div>
  );
}

// ---- Customer Dashboard ----
function CustomerDashboard() {
  const { user } = useMode();
  const [projects, setProjects] = useState<any[]>([]);
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      DashboardService.getCustomerProjects(),
      DashboardService.getCustomerFiles(),
    ]).then(([p, f]) => {
      setProjects(p || []);
      setFiles(f || []);
      setLoading(false);
    });
  }, []);

  const statusColor: Record<string, string> = {
    SUBMITTED: "bg-blue-100 text-blue-700",
    IN_REVIEW: "bg-yellow-100 text-yellow-700",
    IN_PROGRESS: "bg-purple-100 text-purple-700",
    COMPLETED: "bg-green-100 text-green-700",
    ON_HOLD: "bg-gray-100 text-gray-600",
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-64 bg-gray-200 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <div key={i} className="h-28 bg-gray-200 rounded-xl" />)}
        </div>
      </div>
    );
  }

  const activeProjects = projects.filter((p) => p.status !== "COMPLETED");
  const completedProjects = projects.filter((p) => p.status === "COMPLETED");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#002F49]">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your projects and uploaded documents
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500 font-medium">Active Projects</span>
            <div className="p-2 bg-blue-50 rounded-lg"><FolderKanban size={18} className="text-blue-600" /></div>
          </div>
          <p className="text-3xl font-bold text-[#002F49]">{activeProjects.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500 font-medium">Files Uploaded</span>
            <div className="p-2 bg-green-50 rounded-lg"><Upload size={18} className="text-green-600" /></div>
          </div>
          <p className="text-3xl font-bold text-green-600">{files.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500 font-medium">Completed</span>
            <div className="p-2 bg-purple-50 rounded-lg"><CheckCircle2 size={18} className="text-purple-600" /></div>
          </div>
          <p className="text-3xl font-bold text-purple-600">{completedProjects.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Projects */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#002F49]">Active Projects</h2>
            <Link href="/dashboard/my-projects" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {activeProjects.length > 0 ? (
            <div className="space-y-3">
              {activeProjects.slice(0, 5).map((project) => (
                <div key={project.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <FolderKanban size={16} className="text-gray-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{project.title}</p>
                    {project.serviceType && (
                      <p className="text-xs text-gray-400 mt-0.5">{project.serviceType}</p>
                    )}
                  </div>
                  <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-semibold", statusColor[project.status] || "")}>
                    {project.status.replace("_", " ")}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-sm text-gray-400 mb-2">No active projects</p>
              <Link href="/dashboard/my-projects" className="text-sm text-blue-600 hover:underline">
                Submit your first project
              </Link>
            </div>
          )}
        </div>

        {/* Recent Files */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#002F49]">Recent Files</h2>
            <Link href="/dashboard/uploads" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              Upload more <ArrowRight size={14} />
            </Link>
          </div>
          {files.length > 0 ? (
            <div className="space-y-3">
              {files.slice(0, 5).map((file) => (
                <div key={file.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <FileText size={16} className="text-gray-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{file.originalName}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(file.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant="secondary" className="text-[10px]">{file.category}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-sm text-gray-400 mb-2">No files yet</p>
              <Link href="/dashboard/uploads" className="text-sm text-blue-600 hover:underline">
                Upload your first file
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Main Page ----
export default function DashboardPage() {
  const { isAdmin } = useMode();
  return isAdmin ? <AdminDashboard /> : <CustomerDashboard />;
}
