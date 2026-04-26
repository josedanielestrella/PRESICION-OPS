"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  Building,
  Edit3,
  CheckSquare,
  FolderKanban,
  StickyNote,
  Clock,
  Plus,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export default function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [client, setClient] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    DashboardService.getClient(id).then((res) => {
      setClient(res);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded" />
        <div className="h-40 bg-gray-200 rounded-xl" />
        <div className="h-64 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (!client) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 mb-4">Client not found</p>
        <button onClick={() => router.push("/dashboard/clients")} className="text-blue-600 hover:underline text-sm">
          Back to clients
        </button>
      </div>
    );
  }

  const initials = client.name
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .slice(0, 2);

  const statusColor = (s: string) => {
    const map: Record<string, string> = {
      TODO: "bg-gray-100 text-gray-600",
      IN_PROGRESS: "bg-blue-100 text-blue-700",
      DONE: "bg-green-100 text-green-700",
    };
    return map[s] || "bg-gray-100 text-gray-600";
  };

  const projectStatusColor = (s: string) => {
    const map: Record<string, string> = {
      ACTIVE: "bg-green-100 text-green-700",
      ON_HOLD: "bg-yellow-100 text-yellow-700",
      COMPLETED: "bg-blue-100 text-blue-700",
      ARCHIVED: "bg-gray-100 text-gray-500",
    };
    return map[s] || "bg-gray-100 text-gray-500";
  };

  const priorityVariant = (p: string) => {
    const map: Record<string, "danger" | "warning" | "secondary" | "outline"> = {
      URGENT: "danger", HIGH: "warning", MEDIUM: "secondary", LOW: "outline",
    };
    return map[p] || "secondary";
  };

  return (
    <div className="space-y-6">
      {/* Back + Header */}
      <button
        onClick={() => router.push("/dashboard/clients")}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft size={16} /> Back to Clients
      </button>

      {/* Client Info Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <Avatar className="h-16 w-16 shrink-0">
            <AvatarFallback className="text-lg bg-[#002F49] text-white font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold text-[#002F49]">{client.name}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-2">
              {client.company && (
                <span className="text-sm text-gray-500 flex items-center gap-1.5">
                  <Building size={14} className="text-gray-400" /> {client.company}
                </span>
              )}
              {client.email && (
                <a href={`mailto:${client.email}`} className="text-sm text-blue-600 flex items-center gap-1.5 hover:underline">
                  <Mail size={14} /> {client.email}
                </a>
              )}
              {client.phone && (
                <a href={`tel:${client.phone}`} className="text-sm text-gray-500 flex items-center gap-1.5 hover:text-gray-700">
                  <Phone size={14} /> {client.phone}
                </a>
              )}
            </div>
            {client.notes && (
              <p className="text-sm text-gray-400 mt-3 bg-gray-50 p-3 rounded-lg">{client.notes}</p>
            )}
          </div>
          <div className="flex gap-2 shrink-0">
            <div className="bg-blue-50 rounded-lg px-3 py-2 text-center">
              <p className="text-lg font-bold text-blue-600">{client.tasks?.length || 0}</p>
              <p className="text-[10px] text-blue-500 font-medium">Tasks</p>
            </div>
            <div className="bg-green-50 rounded-lg px-3 py-2 text-center">
              <p className="text-lg font-bold text-green-600">{client.projects?.length || 0}</p>
              <p className="text-[10px] text-green-500 font-medium">Projects</p>
            </div>
            <div className="bg-purple-50 rounded-lg px-3 py-2 text-center">
              <p className="text-lg font-bold text-purple-600">{client.notesList?.length || 0}</p>
              <p className="text-[10px] text-purple-500 font-medium">Notes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Tasks, Projects, Notes */}
      <Tabs defaultValue="tasks">
        <TabsList className="bg-gray-100">
          <TabsTrigger value="tasks" className="flex items-center gap-1.5">
            <CheckSquare size={14} /> Tasks ({client.tasks?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="projects" className="flex items-center gap-1.5">
            <FolderKanban size={14} /> Projects ({client.projects?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="notes" className="flex items-center gap-1.5">
            <StickyNote size={14} /> Notes ({client.notesList?.length || 0})
          </TabsTrigger>
        </TabsList>

        {/* Tasks Tab */}
        <TabsContent value="tasks">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {client.tasks?.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {client.tasks.map((task: any) => (
                  <div key={task.id} className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors">
                    <div className={cn("w-2 h-2 rounded-full shrink-0", task.status === "DONE" ? "bg-green-500" : task.status === "IN_PROGRESS" ? "bg-blue-500" : "bg-gray-400")} />
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-sm font-medium", task.status === "DONE" && "line-through text-gray-400")}>{task.title}</p>
                      {task.description && <p className="text-xs text-gray-400 mt-0.5 truncate">{task.description}</p>}
                    </div>
                    <Badge variant={priorityVariant(task.priority)} className="text-[10px]">{task.priority}</Badge>
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium", statusColor(task.status))}>
                      {task.status.replace("_", " ")}
                    </span>
                    {task.dueDate && (
                      <span className="text-xs text-gray-400 flex items-center gap-1 shrink-0">
                        <Clock size={10} /> {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 text-center text-gray-400 text-sm">No tasks for this client</div>
            )}
          </div>
        </TabsContent>

        {/* Projects Tab */}
        <TabsContent value="projects">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {client.projects?.length > 0 ? (
              client.projects.map((project: any) => (
                <div key={project.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: project.color || "#3B82F6" }} />
                    <h3 className="font-semibold text-[#002F49] text-sm">{project.name}</h3>
                  </div>
                  {project.description && <p className="text-xs text-gray-500 mb-3 line-clamp-2">{project.description}</p>}
                  <div className="flex items-center justify-between">
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium", projectStatusColor(project.status))}>
                      {project.status.replace("_", " ")}
                    </span>
                    {project.dueDate && (
                      <span className="text-xs text-gray-400">{new Date(project.dueDate).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-400 text-sm">
                No projects for this client
              </div>
            )}
          </div>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {client.notesList?.length > 0 ? (
              client.notesList.map((note: any) => (
                <div
                  key={note.id}
                  className="rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow"
                  style={{ backgroundColor: note.color || "#FFFFFF" }}
                >
                  <h3 className="font-semibold text-[#002F49] text-sm mb-1">{note.title}</h3>
                  {note.content && <p className="text-xs text-gray-600 whitespace-pre-wrap line-clamp-4">{note.content}</p>}
                  <p className="text-[10px] text-gray-400 mt-2">{new Date(note.updatedAt).toLocaleDateString()}</p>
                </div>
              ))
            ) : (
              <div className="col-span-full bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-400 text-sm">
                No notes for this client
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
