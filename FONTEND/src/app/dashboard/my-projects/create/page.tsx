"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  CloudUpload,
  FileText,
  Image,
  File,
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

const SERVICE_TYPES = [
  "Accounting",
  "Bookkeeping",
  "Tax Preparation",
  "Payroll",
  "Business Consulting",
  "Administration",
  "Project Management",
  "Other",
];

const FILE_CATEGORIES = [
  { value: "DOCUMENT", label: "Document" },
  { value: "INVOICE", label: "Invoice" },
  { value: "CONTRACT", label: "Contract" },
  { value: "TAX", label: "Tax Document" },
  { value: "RECEIPT", label: "Receipt" },
  { value: "OTHER", label: "Other" },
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

export default function CreateMyProjectPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [saving, setSaving] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    serviceType: "",
    notes: "",
  });

  const [files, setFiles] = useState<{ file: globalThis.File; category: string }[]>([]);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const newFiles = Array.from(fileList).map((f) => ({ file: f, category: "DOCUMENT" }));
    setFiles([...files, ...newFiles]);
  };

  const removeFile = (i: number) => setFiles(files.filter((_, idx) => idx !== i));

  const updateFileCategory = (i: number, category: string) => {
    const updated = [...files];
    updated[i].category = category;
    setFiles(updated);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error("Project title is required"); return; }

    setSaving(true);
    try {
      // 1. Create project
      const project = await DashboardService.createCustomerProject(form);
      if (!project?.id) throw new Error("Failed");

      // 2. Upload files linked to the project
      for (const { file, category } of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("category", category);
        formData.append("projectId", project.id);
        await DashboardService.uploadFile(formData);
      }

      toast.success("Project submitted successfully!");
      router.push(`/dashboard/my-projects/${project.id}`);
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
          <button onClick={() => router.push("/dashboard/my-projects")} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft size={18} className="text-gray-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#002F49]">Submit New Project</h1>
            <p className="text-sm text-gray-500">Describe what you need and upload relevant files</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ===== PROJECT INFO ===== */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-[#002F49] mb-4">Project Information</h2>
          <div className="space-y-4">
            <div>
              <Label>Project Title *</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Q2 Tax Filing, Monthly Bookkeeping"
                className="mt-1"
                required
              />
            </div>

            <div>
              <Label>Service Type *</Label>
              <Select value={form.serviceType} onValueChange={(v) => setForm({ ...form, serviceType: v })}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="What service do you need?" /></SelectTrigger>
                <SelectContent>
                  {SERVICE_TYPES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the scope of work, what you need help with, any specific requirements..."
                rows={5}
                className="mt-1"
              />
            </div>

            <div>
              <Label>Additional Notes & Deadlines</Label>
              <Textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="e.g., Need this completed by April 15th, W-2 forms are attached..."
                rows={3}
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* ===== FILES ===== */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-[#002F49] mb-1">Upload Files</h2>
          <p className="text-xs text-gray-400 mb-4">
            Attach receipts, bank statements, invoices, contracts, or any documents related to this project
          </p>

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
            <CloudUpload size={40} className="text-gray-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700 mb-1">Drag & drop files here, or click to browse</p>
            <p className="text-xs text-gray-400">PDF, Images, Excel, Word — up to 50MB each</p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>

          {files.length > 0 && (
            <div className="space-y-3">
              {files.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shrink-0 border border-gray-200">
                    {getFileIcon(item.file.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">{item.file.name}</p>
                    <p className="text-xs text-gray-400">{formatFileSize(item.file.size)}</p>
                  </div>
                  <Select value={item.category} onValueChange={(v) => updateFileCategory(i, v)}>
                    <SelectTrigger className="w-[130px] h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FILE_CATEGORIES.map((c) => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <button type="button" onClick={() => removeFile(i)} className="p-1.5 hover:bg-red-50 rounded text-gray-300 hover:text-red-400">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <p className="text-xs text-gray-400 text-right">{files.length} file{files.length !== 1 ? "s" : ""} ready to upload</p>
            </div>
          )}
        </div>

        {/* ===== SUBMIT ===== */}
        <div className="flex items-center justify-between pt-2 pb-8">
          <button
            type="button"
            onClick={() => router.push("/dashboard/my-projects")}
            className="px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-[#002F49] text-white px-6 py-2.5 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium disabled:opacity-50"
          >
            <Save size={16} /> {saving ? "Submitting..." : "Submit Project"}
          </button>
        </div>
      </form>
    </div>
  );
}
