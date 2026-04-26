"use client";

import { useEffect, useState, useCallback } from "react";
import {
  FileText,
  Image,
  File,
  Download,
  Trash2,
  Search,
  Filter,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

function getFileIcon(mimeType: string, size = 24) {
  if (mimeType.startsWith("image/"))
    return <Image size={size} className="text-blue-500" />;
  if (mimeType.includes("pdf"))
    return <FileText size={size} className="text-red-500" />;
  return <File size={size} className="text-gray-500" />;
}

const categoryColor: Record<string, string> = {
  PROJECT: "bg-blue-100 text-blue-700",
  DOCUMENT: "bg-gray-100 text-gray-700",
  INVOICE: "bg-green-100 text-green-700",
  CONTRACT: "bg-purple-100 text-purple-700",
  TAX: "bg-yellow-100 text-yellow-700",
  RECEIPT: "bg-orange-100 text-orange-700",
  OTHER: "bg-gray-100 text-gray-500",
};

export default function DocumentsPage() {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  const fetch = useCallback(async () => {
    setLoading(true);
    const params: Record<string, string> = {};
    if (category && category !== "all") params.category = category;
    const res = await DashboardService.getCustomerFiles(
      Object.keys(params).length ? params : undefined
    );
    setFiles(res || []);
    setLoading(false);
  }, [category]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  const handleDownload = async (id: string) => {
    try {
      const res = await DashboardService.getFileDownloadUrl(id);
      if (res?.url) window.open(res.url, "_blank");
    } catch {
      toast.error("Could not download file");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this document?")) return;
    await DashboardService.deleteCustomerFile(id);
    toast.success("Document deleted");
    fetch();
  };

  const filteredFiles = search
    ? files.filter((f) =>
        f.originalName.toLowerCase().includes(search.toLowerCase())
      )
    : files;

  // Group by category
  const grouped = filteredFiles.reduce((acc: Record<string, any[]>, file) => {
    const cat = file.category || "OTHER";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(file);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#002F49]">Documents</h1>
        <p className="text-sm text-gray-500 mt-1">
          View and manage all your uploaded documents
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <Input
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-16 bg-gray-200 rounded-xl animate-pulse"
            />
          ))}
        </div>
      ) : filteredFiles.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <FileText size={48} className="text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            No documents found
          </h3>
          <p className="text-sm text-gray-400">
            Upload files from the Upload Files page to see them here
          </p>
        </div>
      ) : category && category !== "all" ? (
        /* Flat list when category is filtered */
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          {filteredFiles.map((file) => (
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
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs text-gray-400">
                    {formatFileSize(file.fileSize)}
                  </span>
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
      ) : (
        /* Grouped by category */
        <div className="space-y-6">
          {Object.entries(grouped).map(([cat, catFiles]) => (
            <div key={cat}>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-semibold ${categoryColor[cat] || categoryColor.OTHER}`}
                >
                  {CATEGORIES.find((c) => c.value === cat)?.label || cat}
                </span>
                <span className="text-xs text-gray-400">
                  {catFiles.length} file{catFiles.length !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
                {catFiles.map((file: any) => (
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
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-xs text-gray-400">
                          {formatFileSize(file.fileSize)}
                        </span>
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
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
