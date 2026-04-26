"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Plus,
  Search,
  Filter,
  LayoutGrid,
  List,
  Trash2,
  Edit3,
  Clock,
  X,
} from "lucide-react";
import { useMode } from "@/modules/dashboard/context/ModeContext";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const BUSINESS_CATEGORIES = [
  { value: "CLIENT", label: "Client" },
  { value: "INTERNAL", label: "Internal" },
  { value: "FOLLOW_UP", label: "Follow-up" },
];

const PERSONAL_CATEGORIES = [
  { value: "HOME", label: "Home" },
  { value: "SELF", label: "Self" },
  { value: "FAMILY", label: "Family" },
  { value: "ERRAND", label: "Errand" },
];

const PRIORITIES = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "URGENT", label: "Urgent" },
];

const STATUSES = [
  { value: "TODO", label: "To Do" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "DONE", label: "Done" },
];

export default function TasksPage() {
  const { mode, isBusiness } = useMode();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "MEDIUM",
    category: isBusiness ? "INTERNAL" : "HOME",
    status: "TODO",
    dueDate: "",
  });

  const categories = isBusiness ? BUSINESS_CATEGORIES : PERSONAL_CATEGORIES;

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    const params: Record<string, string> = { mode };
    if (search) params.search = search;
    if (statusFilter) params.status = statusFilter;
    const res = await DashboardService.getTasks(params);
    setTasks(res?.tasks || []);
    setLoading(false);
  }, [mode, search, statusFilter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const openCreate = () => {
    setEditingTask(null);
    setForm({
      title: "",
      description: "",
      priority: "MEDIUM",
      category: isBusiness ? "INTERNAL" : "HOME",
      status: "TODO",
      dueDate: "",
    });
    setDialogOpen(true);
  };

  const openEdit = (task: any) => {
    setEditingTask(task);
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      category: task.category,
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    try {
      if (editingTask) {
        await DashboardService.updateTask(editingTask.id, form);
        toast.success("Task updated");
      } else {
        await DashboardService.createTask({ ...form, mode });
        toast.success("Task created");
      }
      setDialogOpen(false);
      fetchTasks();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this task?")) return;
    await DashboardService.deleteTask(id);
    toast.success("Task deleted");
    fetchTasks();
  };

  const toggleDone = async (task: any) => {
    const newStatus = task.status === "DONE" ? "TODO" : "DONE";
    await DashboardService.updateTask(task.id, { status: newStatus });
    fetchTasks();
  };

  const priorityVariant = (p: string) => {
    const map: Record<string, "danger" | "warning" | "secondary" | "outline"> = {
      URGENT: "danger",
      HIGH: "warning",
      MEDIUM: "secondary",
      LOW: "outline",
    };
    return map[p] || "secondary";
  };

  const statusColor = (s: string) => {
    const map: Record<string, string> = {
      TODO: "bg-gray-100 text-gray-700",
      IN_PROGRESS: "bg-blue-100 text-blue-700",
      DONE: "bg-green-100 text-green-700",
    };
    return map[s] || "";
  };

  // Kanban view groups
  const kanbanColumns = STATUSES.map((s) => ({
    ...s,
    tasks: tasks.filter((t) => t.status === s.value),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#002F49]">
            {isBusiness ? "Tasks & Projects" : "Tasks & Routines"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {tasks.length} task{tasks.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-[#002F49] text-white px-4 py-2 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium"
        >
          <Plus size={16} /> Add Task
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            {STATUSES.map((s) => (
              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => setViewMode("list")}
            className={cn("p-2 transition-colors", viewMode === "list" ? "bg-[#002F49] text-white" : "bg-white text-gray-500 hover:bg-gray-50")}
          >
            <List size={16} />
          </button>
          <button
            onClick={() => setViewMode("kanban")}
            className={cn("p-2 transition-colors", viewMode === "kanban" ? "bg-[#002F49] text-white" : "bg-white text-gray-500 hover:bg-gray-50")}
          >
            <LayoutGrid size={16} />
          </button>
        </div>
      </div>

      {/* Task List View */}
      {viewMode === "list" && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-gray-400">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-400 mb-3">No tasks found</p>
              <button onClick={openCreate} className="text-sm text-blue-600 hover:underline">
                Create your first task
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors group">
                  <Checkbox
                    checked={task.status === "DONE"}
                    onCheckedChange={() => toggleDone(task)}
                  />
                  <div className="flex-1 min-w-0">
                    <p className={cn("text-sm font-medium", task.status === "DONE" && "line-through text-gray-400")}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      {task.client?.name && (
                        <span className="text-xs text-gray-400">{task.client.name}</span>
                      )}
                      {task.project?.name && (
                        <span className="text-xs text-gray-400">{task.project.name}</span>
                      )}
                      {task.dueDate && (
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock size={10} />
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                  <Badge variant={priorityVariant(task.priority)} className="text-[10px]">
                    {task.priority}
                  </Badge>
                  <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium", statusColor(task.status))}>
                    {task.status.replace("_", " ")}
                  </span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(task)} className="p-1.5 hover:bg-gray-200 rounded">
                      <Edit3 size={14} className="text-gray-500" />
                    </button>
                    <button onClick={() => handleDelete(task.id)} className="p-1.5 hover:bg-red-50 rounded">
                      <Trash2 size={14} className="text-red-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Kanban View */}
      {viewMode === "kanban" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {kanbanColumns.map((col) => (
            <div key={col.value} className="bg-gray-100 rounded-xl p-3">
              <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="text-sm font-semibold text-gray-700">{col.label}</h3>
                <span className="text-xs text-gray-400 bg-white px-2 py-0.5 rounded-full">
                  {col.tasks.length}
                </span>
              </div>
              <div className="space-y-2">
                {col.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-white rounded-lg p-3 border border-gray-200 hover:shadow-sm transition-shadow cursor-pointer"
                    onClick={() => openEdit(task)}
                  >
                    <p className="text-sm font-medium text-gray-800 mb-2">{task.title}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant={priorityVariant(task.priority)} className="text-[10px]">
                        {task.priority}
                      </Badge>
                      {task.dueDate && (
                        <span className="text-[10px] text-gray-400">
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                {col.tasks.length === 0 && (
                  <p className="text-xs text-gray-400 text-center py-4">No tasks</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingTask ? "Edit Task" : "New Task"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Task title..."
                required
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Optional description..."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Priority</Label>
                <Select value={form.priority} onValueChange={(v) => setForm({ ...form, priority: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {PRIORITIES.map((p) => (
                      <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Status</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {STATUSES.map((s) => (
                      <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Due Date</Label>
                <Input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm bg-[#002F49] text-white rounded-lg hover:bg-[#003d5c] font-medium"
              >
                {editingTask ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
