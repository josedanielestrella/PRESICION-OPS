"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  FolderKanban,
  Trash2,
  Edit3,
  MoreVertical,
  FileText,
  Clock,
  ChevronRight,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const STATUSES: Record<string, { label: string; color: string }> = {
  SUBMITTED: { label: "Submitted", color: "bg-blue-100 text-blue-700" },
  IN_REVIEW: { label: "In Review", color: "bg-yellow-100 text-yellow-700" },
  IN_PROGRESS: { label: "In Progress", color: "bg-purple-100 text-purple-700" },
  COMPLETED: { label: "Completed", color: "bg-green-100 text-green-700" },
  ON_HOLD: { label: "On Hold", color: "bg-gray-100 text-gray-600" },
};

export default function MyProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await DashboardService.getCustomerProjects();
    setProjects(res || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Delete this project and all its files?")) return;
    await DashboardService.deleteCustomerProject(id);
    toast.success("Project deleted");
    fetch();
  };

  const status = (s: string) => STATUSES[s] || STATUSES.SUBMITTED;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#002F49]">My Projects</h1>
          <p className="text-sm text-gray-500 mt-1">Submit projects and track their progress</p>
        </div>
        <button
          onClick={() => router.push("/dashboard/my-projects/create")}
          className="flex items-center gap-2 bg-[#002F49] text-white px-5 py-2.5 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium"
        >
          <Plus size={16} /> New Project
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <div key={i} className="h-48 bg-gray-200 rounded-xl animate-pulse" />)}
        </div>
      ) : projects.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
          <FolderKanban size={48} className="text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No projects yet</h3>
          <p className="text-sm text-gray-400 mb-4">Submit a new project to get started with our services</p>
          <button
            onClick={() => router.push("/dashboard/my-projects/create")}
            className="bg-[#002F49] text-white px-5 py-2.5 rounded-lg hover:bg-[#003d5c] text-sm font-medium"
          >
            Submit Your First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => router.push(`/dashboard/my-projects/${project.id}`)}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-gray-300 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[#002F49] text-sm truncate">{project.title}</h3>
                  {project.serviceType && <p className="text-xs text-gray-400 mt-0.5">{project.serviceType}</p>}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger onClick={(e) => e.stopPropagation()} className="p-1 opacity-0 group-hover:opacity-100 transition-opacity outline-none">
                    <MoreVertical size={16} className="text-gray-400" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); router.push(`/dashboard/my-projects/${project.id}/edit`); }}>
                      <Edit3 size={14} className="mr-2" /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={(e) => handleDelete(project.id, e as any)} className="text-red-600">
                      <Trash2 size={14} className="mr-2" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {project.description && <p className="text-xs text-gray-500 mb-3 line-clamp-2">{project.description}</p>}

              {project.adminNotes && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-2.5 mb-3">
                  <p className="text-[10px] text-blue-700 font-semibold uppercase tracking-wide mb-0.5">Admin Note</p>
                  <p className="text-xs text-blue-600">{project.adminNotes}</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className={cn("text-[10px] px-2.5 py-1 rounded-full font-semibold", status(project.status).color)}>
                  {status(project.status).label}
                </span>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><FileText size={12} /> {project._count?.files || 0}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {new Date(project.createdAt).toLocaleDateString()}</span>
                  <ChevronRight size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
