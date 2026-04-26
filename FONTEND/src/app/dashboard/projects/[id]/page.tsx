"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Edit3,
  Trash2,
  CheckSquare,
  StickyNote,
  Clock,
  Users,
  FileText,
  Download,
  Plus,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  ACTIVE: { label: "Active", color: "bg-green-100 text-green-700" },
  ON_HOLD: { label: "On Hold", color: "bg-yellow-100 text-yellow-700" },
  COMPLETED: { label: "Completed", color: "bg-blue-100 text-blue-700" },
  ARCHIVED: { label: "Archived", color: "bg-gray-100 text-gray-500" },
};

const TASK_STATUS: Record<string, string> = {
  TODO: "bg-gray-100 text-gray-600",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
};

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [project, setProject] = useState<any>(null);
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      DashboardService.getProject(id),
      DashboardService.getCustomerFiles({ projectId: id }),
    ]).then(([p, f]) => {
      setProject(p);
      setFiles(f || []);
      setLoading(false);
    });
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Delete this project and all its tasks?")) return;
    await DashboardService.deleteProject(id);
    toast.success("Project deleted");
    router.push("/dashboard/projects");
  };

  const handleDownload = async (fileId: string) => {
    try {
      const res = await DashboardService.getFileDownloadUrl(fileId);
      if (res?.url) window.open(res.url, "_blank");
    } catch { toast.error("Could not download"); }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded" />
        <div className="h-40 bg-gray-200 rounded-xl" />
        <div className="h-64 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 mb-4">Project not found</p>
        <button onClick={() => router.push("/dashboard/projects")} className="text-blue-600 hover:underline text-sm">
          Back to projects
        </button>
      </div>
    );
  }

  const status = STATUS_MAP[project.status] || STATUS_MAP.ACTIVE;
  const doneTasks = project.tasks?.filter((t: any) => t.status === "DONE").length || 0;
  const totalTasks = project.tasks?.length || 0;
  const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Back */}
      <button onClick={() => router.push("/dashboard/projects")} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors">
        <ArrowLeft size={16} /> Back to Projects
      </button>

      {/* Project Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5" style={{ backgroundColor: project.color || "#3B82F6" }} />

        <div className="flex flex-col sm:flex-row items-start gap-5 mt-1">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: project.color || "#3B82F6" }} />
              <h1 className="text-2xl font-bold text-[#002F49]">{project.name}</h1>
              <span className={cn("text-xs px-2.5 py-1 rounded-full font-semibold", status.color)}>{status.label}</span>
            </div>

            {project.description && <p className="text-sm text-gray-500 mb-3">{project.description}</p>}

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              {project.client && (
                <span className="flex items-center gap-1.5"><Users size={14} className="text-gray-400" /> {project.client.name}</span>
              )}
              {project.dueDate && (
                <span className="flex items-center gap-1.5"><Clock size={14} className="text-gray-400" /> Due {new Date(project.dueDate).toLocaleDateString()}</span>
              )}
              <span className="text-xs text-gray-400">Created {new Date(project.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => router.push(`/dashboard/projects/${id}/edit`)}
              className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <Edit3 size={14} /> Edit
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center gap-1.5 px-4 py-2 border border-red-200 rounded-lg text-sm text-red-500 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>

        {/* Progress bar */}
        {totalTasks > 0 && (
          <div className="mt-5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-gray-500 font-medium">Progress</span>
              <span className="text-xs text-gray-500">{doneTasks}/{totalTasks} tasks ({progress}%)</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all"
                style={{ width: `${progress}%`, backgroundColor: project.color || "#3B82F6" }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-[#002F49]">{totalTasks}</p>
          <p className="text-xs text-gray-500 mt-1">Tasks</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">{project.notes?.length || 0}</p>
          <p className="text-xs text-gray-500 mt-1">Notes</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{files.length}</p>
          <p className="text-xs text-gray-500 mt-1">Files</p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="tasks">
        <TabsList className="bg-gray-100">
          <TabsTrigger value="tasks" className="flex items-center gap-1.5"><CheckSquare size={14} /> Tasks</TabsTrigger>
          <TabsTrigger value="notes" className="flex items-center gap-1.5"><StickyNote size={14} /> Notes</TabsTrigger>
          <TabsTrigger value="files" className="flex items-center gap-1.5"><FileText size={14} /> Files</TabsTrigger>
        </TabsList>

        {/* Tasks */}
        <TabsContent value="tasks">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {project.tasks?.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {project.tasks.map((task: any) => (
                  <div key={task.id} className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors">
                    <div className={cn("w-2.5 h-2.5 rounded-full shrink-0", task.status === "DONE" ? "bg-green-500" : task.status === "IN_PROGRESS" ? "bg-blue-500" : "bg-gray-400")} />
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-sm font-medium", task.status === "DONE" && "line-through text-gray-400")}>{task.title}</p>
                      {task.description && <p className="text-xs text-gray-400 mt-0.5 truncate">{task.description}</p>}
                    </div>
                    <Badge variant={task.priority === "HIGH" || task.priority === "URGENT" ? "warning" : "secondary"} className="text-[10px]">{task.priority}</Badge>
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium", TASK_STATUS[task.status] || "")}>{task.status.replace("_", " ")}</span>
                    {task.dueDate && <span className="text-xs text-gray-400 shrink-0">{new Date(task.dueDate).toLocaleDateString()}</span>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 text-center text-gray-400 text-sm">No tasks yet</div>
            )}
          </div>
        </TabsContent>

        {/* Notes */}
        <TabsContent value="notes">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.notes?.length > 0 ? (
              project.notes.map((note: any) => (
                <div key={note.id} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow" style={{ backgroundColor: note.color || "#FFFFFF" }}>
                  <h3 className="font-semibold text-[#002F49] text-sm mb-1">{note.title}</h3>
                  {note.content && <p className="text-xs text-gray-600 whitespace-pre-wrap line-clamp-4">{note.content}</p>}
                  <p className="text-[10px] text-gray-400 mt-2">{new Date(note.updatedAt).toLocaleDateString()}</p>
                </div>
              ))
            ) : (
              <div className="col-span-full bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-400 text-sm">No notes yet</div>
            )}
          </div>
        </TabsContent>

        {/* Files */}
        <TabsContent value="files">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {files.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {files.map((file: any) => (
                  <div key={file.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors group">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                      <FileText size={18} className="text-gray-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{file.originalName}</p>
                      <p className="text-xs text-gray-400">{new Date(file.createdAt).toLocaleDateString()}</p>
                    </div>
                    <button onClick={() => handleDownload(file.id)} className="p-2 hover:bg-blue-50 rounded-lg text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Download size={16} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 text-center text-gray-400 text-sm">No files uploaded</div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
