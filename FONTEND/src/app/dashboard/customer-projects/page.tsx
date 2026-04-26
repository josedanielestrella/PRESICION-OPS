"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Inbox,
  Clock,
  FileText,
  ChevronRight,
  User,
  Filter,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const STATUSES: Record<string, { label: string; color: string }> = {
  SUBMITTED: { label: "Submitted", color: "bg-blue-100 text-blue-700" },
  IN_REVIEW: { label: "In Review", color: "bg-yellow-100 text-yellow-700" },
  IN_PROGRESS: { label: "In Progress", color: "bg-purple-100 text-purple-700" },
  COMPLETED: { label: "Completed", color: "bg-green-100 text-green-700" },
  ON_HOLD: { label: "On Hold", color: "bg-gray-100 text-gray-600" },
};

export default function CustomerProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await DashboardService.getCustomerProjects();
    setProjects(res || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const filtered = statusFilter && statusFilter !== "all"
    ? projects.filter((p) => p.status === statusFilter)
    : projects;

  const status = (s: string) => STATUSES[s] || STATUSES.SUBMITTED;

  const counts = {
    total: projects.length,
    submitted: projects.filter((p) => p.status === "SUBMITTED").length,
    inProgress: projects.filter((p) => p.status === "IN_PROGRESS" || p.status === "IN_REVIEW").length,
    completed: projects.filter((p) => p.status === "COMPLETED").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#002F49]">Customer Projects</h1>
        <p className="text-sm text-gray-500 mt-1">Review and manage projects submitted by customers</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-[#002F49]">{counts.total}</p>
          <p className="text-xs text-gray-500 mt-1">Total</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{counts.submitted}</p>
          <p className="text-xs text-gray-500 mt-1">New</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">{counts.inProgress}</p>
          <p className="text-xs text-gray-500 mt-1">In Progress</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{counts.completed}</p>
          <p className="text-xs text-gray-500 mt-1">Completed</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-3">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[170px]">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {Object.entries(STATUSES).map(([k, v]) => (
              <SelectItem key={k} value={k}>{v.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Projects List */}
      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-24 bg-gray-200 rounded-xl animate-pulse" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
          <Inbox size={48} className="text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No customer projects</h3>
          <p className="text-sm text-gray-400">Projects submitted by customers will appear here</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
          {filtered.map((project) => (
            <div
              key={project.id}
              onClick={() => router.push(`/dashboard/customer-projects/${project.id}`)}
              className="flex items-center gap-4 p-5 hover:bg-blue-50/50 transition-colors cursor-pointer group"
            >
              <Avatar className="h-10 w-10 shrink-0">
                <AvatarFallback className="text-xs bg-[#002F49] text-white font-bold">
                  {project.user?.name?.[0]}{project.user?.lName?.[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-sm font-semibold text-gray-800 truncate">{project.title}</p>
                  {project.serviceType && (
                    <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full shrink-0">{project.serviceType}</span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><User size={11} /> {project.user?.name} {project.user?.lName}</span>
                  <span className="flex items-center gap-1"><FileText size={11} /> {project._count?.files || 0} files</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <span className={cn("text-[10px] px-2.5 py-1 rounded-full font-semibold shrink-0", status(project.status).color)}>
                {status(project.status).label}
              </span>
              <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 transition-colors shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
