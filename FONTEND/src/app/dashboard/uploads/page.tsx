"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import {
  Upload,
  FileText,
  Image,
  File,
  Trash2,
  Download,
  Search,
  X,
  CloudUpload,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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

const CATEGORIES = [
  { value: "PROJECT", label: "Project File" },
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

function getFileIcon(mimeType: string) {
  if (mimeType.startsWith("image/")) return <Image size={20} className="text-blue-500" />;
  if (mimeType.includes("pdf")) return <FileText size={20} className="text-red-500" />;
  return <File size={20} className="text-gray-500" />;
}

export default function UploadsPage() {
  const [files, setFiles] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [category, setCategory] = useState("");
  const [projectId, setProjectId] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchFiles = useCallback(async () => {
    setLoading(true);
    const params: Record<string, string> = {};
    if (category) params.category = category;
    const [filesRes, projectsRes] = await Promise.all([
      DashboardService.getCustomerFiles(Object.keys(params).length ? params : undefined),
      DashboardService.getCustomerProjects(),
    ]);
    setFiles(filesRes || []);
    setProjects(projectsRes || []);
    setLoading(false);
  }, [category]);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  const handleUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    setUploading(true);
    try {
      for (const file of Array.from(fileList)) {
        const formData = new FormData();
        formData.append("file", file);
        if (category) formData.append("category", category);
        if (projectId) formData.append("projectId", projectId);
        await DashboardService.uploadFile(formData);
      }
      toast.success(`${fileList.length} file(s) uploaded`);
      fetchFiles();
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    handleUpload(e.dataTransfer.files);
  };

  const handleDownload = async (id: string) => {
    try {
      const res = await DashboardService.getFileDownloadUrl(id);
      if (res?.url) window.open(res.url, "_blank");
    } catch {
      toast.error("Could not download file");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this file?")) return;
    await DashboardService.deleteCustomerFile(id);
    toast.success("File deleted");
    fetchFiles();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#002F49]">Upload Files</h1>
        <p className="text-sm text-gray-500 mt-1">
          Upload documents, PDFs, receipts, and project files
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={cn(
          "border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer",
          dragActive
            ? "border-[#002F49] bg-blue-50"
            : "border-gray-300 hover:border-[#002F49] hover:bg-gray-50",
          uploading && "opacity-50 pointer-events-none"
        )}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <CloudUpload size={40} className="text-gray-400 mx-auto mb-3" />
        <p className="text-sm font-medium text-gray-700 mb-1">
          {uploading ? "Uploading..." : "Drag & drop files here, or click to browse"}
        </p>
        <p className="text-xs text-gray-400">PDF, Images, Documents up to 50MB</p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => handleUpload(e.target.files)}
        />
      </div>

      {/* Upload options */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="w-full sm:w-48">
          <Label className="text-xs text-gray-500 mb-1 block">Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="h-9">
              <SelectValue placeholder="All files" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Files</SelectItem>
              {CATEGORIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="w-full sm:w-48">
          <Label className="text-xs text-gray-500 mb-1 block">Link to Project</Label>
          <Select value={projectId} onValueChange={setProjectId}>
            <SelectTrigger className="h-9">
              <SelectValue placeholder="No project" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No Project</SelectItem>
              {projects.map((p: any) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Files List */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-gray-200 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : files.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Upload size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400">No files uploaded yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors group"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                {getFileIcon(file.mimeType)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">
                  {file.originalName}
                </p>
                <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                  <span className="text-xs text-gray-400">
                    {formatFileSize(file.fileSize)}
                  </span>
                  <Badge variant="secondary" className="text-[10px]">
                    {file.category}
                  </Badge>
                  {file.project && (
                    <span className="text-xs text-blue-500">
                      {file.project.title}
                    </span>
                  )}
                  <span className="text-xs text-gray-400">
                    {new Date(file.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleDownload(file.id)}
                  className="p-2 hover:bg-blue-50 rounded-lg text-blue-500"
                >
                  <Download size={16} />
                </button>
                <button
                  onClick={() => handleDelete(file.id)}
                  className="p-2 hover:bg-red-50 rounded-lg text-red-400"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
