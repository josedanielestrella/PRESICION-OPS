"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Plus,
  X,
  CloudUpload,
  FileText,
  Image,
  File,
  CheckSquare,
  Trash2,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const STATUSES = [
  { value: "ACTIVE", label: "Active" },
  { value: "ON_HOLD", label: "On Hold" },
  { value: "COMPLETED", label: "Completed" },
];

const COLORS = [
  "#3B82F6", "#10B981", "#8B5CF6", "#F59E0B", "#EF4444",
  "#EC4899", "#06B6D4", "#84CC16", "#F97316", "#6366F1",
];

const PRIORITIES = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "URGENT", label: "Urgent" },
];

function formatFileSize(bytes: number) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

function getFileIcon(type: string) {
  if (type.startsWith("image/")) return <Image size={18} className="text-blue-500" />;
  if (type.includes("pdf")) return <FileText size={18} className="text-red-500" />;
  return <File size={18} className="text-gray-500" />;
}

export default function CreateProjectPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [clients, setClients] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Form state
  const [form, setForm] = useState({
    name: "",
    description: "",
    status: "ACTIVE",
    clientId: "",
    dueDate: "",
    color: "#3B82F6",
  });

  // Inline tasks
  const [tasks, setTasks] = useState<{ title: string; priority: string; dueDate: string }[]>([]);
  const [newTask, setNewTask] = useState({ title: "", priority: "MEDIUM", dueDate: "" });

  // Inline notes
  const [notes, setNotes] = useState<{ title: string; content: string }[]>([]);
  const [newNote, setNewNote] = useState({ title: "", content: "" });

  // Files to upload
  const [files, setFiles] = useState<globalThis.File[]>([]);

  useEffect(() => {
    DashboardService.getClients().then((res) => setClients(res || []));
  }, []);

  const addTask = () => {
    if (!newTask.title.trim()) return;
    setTasks([...tasks, { ...newTask }]);
    setNewTask({ title: "", priority: "MEDIUM", dueDate: "" });
  };

  const removeTask = (i: number) => setTasks(tasks.filter((_, idx) => idx !== i));

  const addNote = () => {
    if (!newNote.title.trim()) return;
    setNotes([...notes, { ...newNote }]);
    setNewNote({ title: "", content: "" });
  };

  const removeNote = (i: number) => setNotes(notes.filter((_, idx) => idx !== i));

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    setFiles([...files, ...Array.from(fileList)]);
  };

  const removeFile = (i: number) => setFiles(files.filter((_, idx) => idx !== i));

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error("Project name is required"); return; }

    setSaving(true);
    try {
      // 1. Create project
      const project = await DashboardService.createProject({
        ...form,
        clientId: form.clientId || null,
      });

      if (!project?.id) throw new Error("Failed to create project");

      // 2. Create tasks
      for (const task of tasks) {
        await DashboardService.createTask({
          title: task.title,
          priority: task.priority,
          dueDate: task.dueDate || undefined,
          mode: "BUSINESS",
          category: "CLIENT",
          status: "TODO",
          projectId: project.id,
          clientId: form.clientId || undefined,
        });
      }

      // 3. Create notes
      for (const note of notes) {
        await DashboardService.createNote({
          title: note.title,
          content: note.content,
          mode: "BUSINESS",
          projectId: project.id,
        });
      }

      // 4. Upload files
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("category", "PROJECT");
        formData.append("projectId", project.id);
        await DashboardService.uploadFile(formData);
      }

      toast.success("Project created successfully!");
      router.push(`/dashboard/projects/${project.id}`);
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/dashboard/projects")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={18} className="text-gray-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#002F49]">Create Project</h1>
            <p className="text-sm text-gray-500">Fill in the details to start a new project</p>
          </div>
        </div>
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex items-center gap-2 bg-[#002F49] text-white px-5 py-2.5 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium disabled:opacity-50"
        >
          <Save size={16} /> {saving ? "Saving..." : "Create Project"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ===== PROJECT DETAILS ===== */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-[#002F49] mb-4">Project Details</h2>
          <div className="space-y-4">
            <div>
              <Label>Project Name *</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Website Redesign, Q2 Marketing Campaign"
                className="mt-1"
                required
              />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the scope, goals, and deliverables..."
                rows={4}
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <Label>Status</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {STATUSES.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Client</Label>
                <Select value={form.clientId} onValueChange={(v) => setForm({ ...form, clientId: v === "none" ? "" : v })}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select client" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No client</SelectItem>
                    {clients.map((c: any) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Due Date</Label>
                <Input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label>Project Color</Label>
              <div className="flex gap-2 mt-2">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({ ...form, color: c })}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 transition-all hover:scale-110",
                      form.color === c ? "border-[#002F49] scale-110 ring-2 ring-[#002F49]/20" : "border-transparent"
                    )}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===== TASKS ===== */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-[#002F49] mb-1">Tasks</h2>
          <p className="text-xs text-gray-400 mb-4">Add initial tasks for this project</p>

          {tasks.length > 0 && (
            <div className="space-y-2 mb-4">
              {tasks.map((task, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <CheckSquare size={16} className="text-gray-400 shrink-0" />
                  <span className="text-sm flex-1 font-medium">{task.title}</span>
                  <span className="text-[10px] px-2 py-0.5 bg-gray-200 rounded-full text-gray-600">{task.priority}</span>
                  {task.dueDate && <span className="text-xs text-gray-400">{task.dueDate}</span>}
                  <button type="button" onClick={() => removeTask(i)} className="p-1 hover:bg-red-50 rounded text-gray-300 hover:text-red-400">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              placeholder="Task title..."
              className="flex-1"
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTask())}
            />
            <Select value={newTask.priority} onValueChange={(v) => setNewTask({ ...newTask, priority: v })}>
              <SelectTrigger className="w-[120px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                {PRIORITIES.map((p) => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
              </SelectContent>
            </Select>
            <Input
              type="date"
              value={newTask.dueDate}
              onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
              className="w-[150px]"
            />
            <button
              type="button"
              onClick={addTask}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors shrink-0"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* ===== NOTES ===== */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-[#002F49] mb-1">Notes</h2>
          <p className="text-xs text-gray-400 mb-4">Add notes, SOPs, or reference info</p>

          {notes.length > 0 && (
            <div className="space-y-2 mb-4">
              {notes.map((note, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-gray-700">{note.title}</span>
                    <button type="button" onClick={() => removeNote(i)} className="p-1 hover:bg-red-50 rounded text-gray-300 hover:text-red-400">
                      <X size={14} />
                    </button>
                  </div>
                  {note.content && <p className="text-xs text-gray-500 whitespace-pre-wrap">{note.content}</p>}
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <Input
              value={newNote.title}
              onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
              placeholder="Note title..."
            />
            <Textarea
              value={newNote.content}
              onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
              placeholder="Note content..."
              rows={2}
            />
            <button
              type="button"
              onClick={addNote}
              className="flex items-center gap-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
            >
              <Plus size={14} /> Add Note
            </button>
          </div>
        </div>

        {/* ===== FILES ===== */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-[#002F49] mb-1">Files & Attachments</h2>
          <p className="text-xs text-gray-400 mb-4">Upload project files, contracts, briefs, images</p>

          <div
            className={cn(
              "border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer mb-4",
              dragActive ? "border-[#002F49] bg-blue-50" : "border-gray-300 hover:border-[#002F49] hover:bg-gray-50"
            )}
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <CloudUpload size={36} className="text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700 mb-1">Drag & drop files here, or click to browse</p>
            <p className="text-xs text-gray-400">PDF, Images, Documents up to 50MB each</p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>

          {files.length > 0 && (
            <div className="space-y-2">
              {files.map((file, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-white rounded flex items-center justify-center shrink-0">
                    {getFileIcon(file.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">{file.name}</p>
                    <p className="text-xs text-gray-400">{formatFileSize(file.size)}</p>
                  </div>
                  <button type="button" onClick={() => removeFile(i)} className="p-1.5 hover:bg-red-50 rounded text-gray-300 hover:text-red-400">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <p className="text-xs text-gray-400 text-right">{files.length} file{files.length !== 1 ? "s" : ""} selected</p>
            </div>
          )}
        </div>

        {/* ===== SUBMIT ===== */}
        <div className="flex items-center justify-between pt-2 pb-8">
          <button
            type="button"
            onClick={() => router.push("/dashboard/projects")}
            className="px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-[#002F49] text-white px-6 py-2.5 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium disabled:opacity-50"
          >
            <Save size={16} /> {saving ? "Creating..." : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
}
