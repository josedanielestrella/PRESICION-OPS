"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  FolderKanban,
  Trash2,
  Edit3,
  MoreVertical,
  CheckSquare,
  ChevronRight,
  Clock,
  Users,
  StickyNote,
  Inbox,
  User,
  FileText,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const PROJECT_STATUSES: Record<string, { label: string; color: string }> = {
  ACTIVE: { label: "Active", color: "bg-green-100 text-green-700" },
  ON_HOLD: { label: "On Hold", color: "bg-yellow-100 text-yellow-700" },
  COMPLETED: { label: "Completed", color: "bg-blue-100 text-blue-700" },
  ARCHIVED: { label: "Archived", color: "bg-gray-100 text-gray-500" },
};

const CUSTOMER_STATUSES: Record<string, { label: string; color: string }> = {
  SUBMITTED: { label: "Submitted", color: "bg-blue-100 text-blue-700" },
  IN_REVIEW: { label: "In Review", color: "bg-yellow-100 text-yellow-700" },
  IN_PROGRESS: { label: "In Progress", color: "bg-purple-100 text-purple-700" },
  COMPLETED: { label: "Completed", color: "bg-green-100 text-green-700" },
  ON_HOLD: { label: "On Hold", color: "bg-gray-100 text-gray-600" },
};

export default function ProjectsPage() {
  const router = useRouter();
  const [adminProjects, setAdminProjects] = useState<any[]>([]);
  const [customerProjects, setCustomerProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetch = useCallback(async () => {
    setLoading(true);
    const params: Record<string, string> = {};
    if (search) params.search = search;
    const [ap, cp] = await Promise.all([
      DashboardService.getProjects(params),
      DashboardService.getCustomerProjects(),
    ]);
    setAdminProjects(ap || []);
    setCustomerProjects(cp || []);
    setLoading(false);
  }, [search]);

  useEffect(() => { fetch(); }, [fetch]);

  const handleDeleteAdmin = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Delete this project?")) return;
    await DashboardService.deleteProject(id);
    toast.success("Deleted");
    fetch();
  };

  const newSubmissions = customerProjects.filter((p) => p.status === "SUBMITTED").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#002F49]">Projects</h1>
          <p className="text-sm text-gray-500 mt-1">Your projects and customer submissions</p>
        </div>
        <button
          onClick={() => router.push("/dashboard/projects/create")}
          className="flex items-center gap-2 bg-[#002F49] text-white px-5 py-2.5 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium"
        >
          <Plus size={16} /> New Project
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <Input placeholder="Search projects..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      <Tabs defaultValue="my-projects">
        <TabsList className="bg-gray-100">
          <TabsTrigger value="my-projects" className="flex items-center gap-1.5">
            <FolderKanban size={14} /> My Projects ({adminProjects.length})
          </TabsTrigger>
          <TabsTrigger value="customer" className="flex items-center gap-1.5">
            <Inbox size={14} /> Customer Submissions
            {newSubmissions > 0 && (
              <span className="ml-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {newSubmissions}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        {/* My Projects Tab */}
        <TabsContent value="my-projects">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => <div key={i} className="h-48 bg-gray-200 rounded-xl animate-pulse" />)}
            </div>
          ) : adminProjects.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
              <FolderKanban size={48} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-700 mb-2">No projects yet</h3>
              <button onClick={() => router.push("/dashboard/projects/create")} className="bg-[#002F49] text-white px-5 py-2.5 rounded-lg hover:bg-[#003d5c] text-sm font-medium">
                Create Your First Project
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {adminProjects.map((project) => {
                const st = PROJECT_STATUSES[project.status] || PROJECT_STATUSES.ACTIVE;
                return (
                  <div
                    key={project.id}
                    onClick={() => router.push(`/dashboard/projects/${project.id}`)}
                    className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-gray-300 transition-all cursor-pointer group relative"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl" style={{ backgroundColor: project.color || "#3B82F6" }} />
                    <div className="flex items-start justify-between mb-3 mt-1">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: project.color || "#3B82F6" }} />
                        <h3 className="font-semibold text-[#002F49] text-sm truncate">{project.name}</h3>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger onClick={(e) => e.stopPropagation()} className="p-1 opacity-0 group-hover:opacity-100 transition-opacity outline-none shrink-0">
                          <MoreVertical size={16} className="text-gray-400" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); router.push(`/dashboard/projects/${project.id}/edit`); }}>
                            <Edit3 size={14} className="mr-2" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => handleDeleteAdmin(project.id, e as any)} className="text-red-600">
                            <Trash2 size={14} className="mr-2" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    {project.description && <p className="text-xs text-gray-500 mb-3 line-clamp-2">{project.description}</p>}
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      {project.client && <span className="text-xs text-gray-500 flex items-center gap-1 bg-gray-50 px-2 py-0.5 rounded"><Users size={11} /> {project.client.name}</span>}
                      {project.dueDate && <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={11} /> {new Date(project.dueDate).toLocaleDateString()}</span>}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <span className={cn("text-[10px] px-2.5 py-1 rounded-full font-semibold", st.color)}>{st.label}</span>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><CheckSquare size={12} /> {project._count?.tasks || 0}</span>
                        <ChevronRight size={14} className="text-gray-300 group-hover:text-gray-500" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* Customer Submissions Tab */}
        <TabsContent value="customer">
          {loading ? (
            <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-24 bg-gray-200 rounded-xl animate-pulse" />)}</div>
          ) : customerProjects.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
              <Inbox size={48} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-700 mb-2">No customer submissions</h3>
              <p className="text-sm text-gray-400">Projects submitted by customers will appear here</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
              {customerProjects.map((project) => {
                const st = CUSTOMER_STATUSES[project.status] || CUSTOMER_STATUSES.SUBMITTED;
                return (
                  <div
                    key={project.id}
                    onClick={() => router.push(`/dashboard/customer-projects/${project.id}`)}
                    className={cn(
                      "flex items-center gap-4 p-5 hover:bg-blue-50/50 transition-colors cursor-pointer group",
                      project.status === "SUBMITTED" && "bg-blue-50/30"
                    )}
                  >
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarFallback className="text-xs bg-[#002F49] text-white font-bold">
                        {project.user?.name?.[0]}{project.user?.lName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-sm font-semibold text-gray-800 truncate">{project.title}</p>
                        {project.status === "SUBMITTED" && <span className="w-2 h-2 bg-blue-500 rounded-full shrink-0" />}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><User size={11} /> {project.user?.name} {project.user?.lName}</span>
                        {project.serviceType && <span>{project.serviceType}</span>}
                        <span className="flex items-center gap-1"><FileText size={11} /> {project._count?.files || 0} files</span>
                        <span className="flex items-center gap-1"><Clock size={11} /> {new Date(project.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <span className={cn("text-[10px] px-2.5 py-1 rounded-full font-semibold shrink-0", st.color)}>{st.label}</span>
                    <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 shrink-0" />
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
