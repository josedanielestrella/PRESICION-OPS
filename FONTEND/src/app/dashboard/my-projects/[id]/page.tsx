"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Edit3,
  Trash2,
  FileText,
  Image,
  File,
  Download,
  Clock,
  CloudUpload,
  MessageSquare,
  Send,
  Paperclip,
  X,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const STATUSES: Record<string, { label: string; color: string }> = {
  SUBMITTED: { label: "Submitted", color: "bg-blue-100 text-blue-700" },
  IN_REVIEW: { label: "In Review", color: "bg-yellow-100 text-yellow-700" },
  IN_PROGRESS: { label: "In Progress", color: "bg-purple-100 text-purple-700" },
  COMPLETED: { label: "Completed", color: "bg-green-100 text-green-700" },
  ON_HOLD: { label: "On Hold", color: "bg-gray-100 text-gray-600" },
};

function formatFileSize(bytes: number) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

function getFileIcon(name: string) {
  const ext = name?.split(".").pop()?.toLowerCase() || "";
  if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) return <Image size={16} className="text-blue-500" />;
  if (ext === "pdf") return <FileText size={16} className="text-red-500" />;
  return <File size={16} className="text-gray-500" />;
}

export default function MyProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadRef = useRef<HTMLInputElement>(null);

  const [project, setProject] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [attachFile, setAttachFile] = useState<globalThis.File | null>(null);

  const fetchAll = async () => {
    const [p, c] = await Promise.all([
      DashboardService.getCustomerProject(id),
      DashboardService.getProjectComments(id),
    ]);
    setProject(p);
    setComments(c || []);
    setLoading(false);
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  useEffect(() => { if (id) fetchAll(); }, [id]);

  const handleSendMessage = async () => {
    if (!message.trim() && !attachFile) return;
    setSending(true);
    try {
      const formData = new FormData();
      formData.append("content", message || (attachFile ? `Sent file: ${attachFile.name}` : ""));
      if (attachFile) formData.append("file", attachFile);
      await DashboardService.addProjectComment(id, formData);
      setMessage("");
      setAttachFile(null);
      fetchAll();
    } catch { toast.error("Failed to send"); }
    finally { setSending(false); }
  };

  const handleDownloadComment = async (commentId: string) => {
    try {
      const res = await DashboardService.getCommentFileUrl(commentId);
      if (res?.url) window.open(res.url, "_blank");
    } catch { toast.error("Could not download"); }
  };

  const handleDownloadFile = async (fileId: string) => {
    try {
      const res = await DashboardService.getFileDownloadUrl(fileId);
      if (res?.url) window.open(res.url, "_blank");
    } catch { toast.error("Could not download"); }
  };

  const handleUploadMore = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    for (const file of Array.from(fileList)) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", "DOCUMENT");
      formData.append("projectId", id);
      await DashboardService.uploadFile(formData);
    }
    toast.success("Files uploaded");
    setUploading(false);
    fetchAll();
  };

  const handleDelete = async () => {
    if (!confirm("Delete this project?")) return;
    await DashboardService.deleteCustomerProject(id);
    toast.success("Project deleted");
    router.push("/dashboard/my-projects");
  };

  if (loading) {
    return <div className="space-y-6 animate-pulse"><div className="h-8 w-48 bg-gray-200 rounded" /><div className="h-48 bg-gray-200 rounded-xl" /><div className="h-96 bg-gray-200 rounded-xl" /></div>;
  }

  if (!project) {
    return <div className="text-center py-20"><p className="text-gray-400 mb-4">Project not found</p><button onClick={() => router.push("/dashboard/my-projects")} className="text-blue-600 hover:underline text-sm">Back</button></div>;
  }

  const status = STATUSES[project.status] || STATUSES.SUBMITTED;

  return (
    <div className="space-y-6">
      <button onClick={() => router.push("/dashboard/my-projects")} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors">
        <ArrowLeft size={16} /> Back to My Projects
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Project + Communication */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Header */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-xl font-bold text-[#002F49]">{project.title}</h1>
                  <span className={cn("text-xs px-2.5 py-1 rounded-full font-semibold", status.color)}>{status.label}</span>
                </div>
                {project.serviceType && <Badge variant="secondary" className="mb-3">{project.serviceType}</Badge>}
                {project.description && <p className="text-sm text-gray-600 leading-relaxed mb-3">{project.description}</p>}
                {project.notes && (
                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <p className="text-xs text-gray-500 font-medium mb-1">Your Notes:</p>
                    <p className="text-sm text-gray-600">{project.notes}</p>
                  </div>
                )}
                <p className="text-xs text-gray-400 flex items-center gap-1"><Clock size={12} /> Submitted {new Date(project.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => router.push(`/dashboard/my-projects/${id}/edit`)} className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"><Edit3 size={14} /> Edit</button>
                <button onClick={handleDelete} className="flex items-center gap-1.5 px-3 py-2 border border-red-200 rounded-lg text-sm text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>
              </div>
            </div>

            {project.adminNotes && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                <div className="flex items-center gap-2 mb-1">
                  <MessageSquare size={14} className="text-blue-600" />
                  <p className="text-xs text-blue-700 font-semibold uppercase tracking-wide">Message from Precision Ops</p>
                </div>
                <p className="text-sm text-blue-700">{project.adminNotes}</p>
              </div>
            )}
          </div>

          {/* Communication Thread */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-[#002F49]">Messages</h2>
              <p className="text-xs text-gray-400">Communicate with Precision Ops about this project</p>
            </div>

            <div className="px-6 py-4 space-y-4 max-h-[500px] overflow-y-auto bg-gray-50/50">
              {comments.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-8">No messages yet. Send a message or file below.</p>
              )}
              {comments.map((comment) => {
                const isAdmin = comment.user?.roles?.includes("ADMIN");
                return (
                  <div key={comment.id} className={cn("flex gap-3", !isAdmin && "flex-row-reverse")}>
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarFallback className={cn("text-[10px] font-bold", isAdmin ? "bg-[#002F49] text-white" : "bg-[#FECA39] text-[#002F49]")}>
                        {comment.user?.name?.[0]}{comment.user?.lName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="max-w-[75%]">
                      <div className={cn(
                        "rounded-xl px-4 py-2.5",
                        !isAdmin ? "bg-[#002F49] text-white rounded-tr-none" : "bg-white border border-gray-200 rounded-tl-none"
                      )}>
                        <p className={cn("text-sm", !isAdmin ? "text-white" : "text-gray-800")}>{comment.content}</p>
                        {comment.fileKey && (
                          <button
                            onClick={() => handleDownloadComment(comment.id)}
                            className={cn(
                              "flex items-center gap-2 mt-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                              !isAdmin ? "bg-white/10 hover:bg-white/20 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                            )}
                          >
                            <Paperclip size={12} />
                            {comment.fileName} {comment.fileSize && `(${formatFileSize(comment.fileSize)})`}
                            <Download size={12} />
                          </button>
                        )}
                      </div>
                      <p className={cn("text-[10px] text-gray-400 mt-1", !isAdmin && "text-right")}>
                        {isAdmin ? "Precision Ops" : "You"} · {new Date(comment.createdAt).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="px-6 py-4 border-t border-gray-100 bg-white">
              {attachFile && (
                <div className="flex items-center gap-2 mb-2 px-3 py-2 bg-gray-50 rounded-lg text-sm">
                  <Paperclip size={14} className="text-gray-400" />
                  <span className="text-gray-600 truncate flex-1">{attachFile.name}</span>
                  <button onClick={() => setAttachFile(null)} className="text-gray-400 hover:text-red-400"><X size={14} /></button>
                </div>
              )}
              <div className="flex items-end gap-2">
                <button onClick={() => fileInputRef.current?.click()} className="p-2.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 shrink-0">
                  <Paperclip size={18} />
                </button>
                <input ref={fileInputRef} type="file" className="hidden" onChange={(e) => setAttachFile(e.target.files?.[0] || null)} />
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1"
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                />
                <button onClick={handleSendMessage} disabled={sending || (!message.trim() && !attachFile)} className="p-2.5 bg-[#002F49] hover:bg-[#003d5c] text-white rounded-lg disabled:opacity-40 shrink-0">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Files */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-[#002F49]">Your Files</h3>
              <button onClick={() => uploadRef.current?.click()} disabled={uploading} className="text-xs text-blue-600 hover:underline">
                {uploading ? "Uploading..." : "+ Add Files"}
              </button>
              <input ref={uploadRef} type="file" multiple className="hidden" onChange={(e) => handleUploadMore(e.target.files)} />
            </div>
            {project.files?.length > 0 ? (
              <div className="space-y-2">
                {project.files.map((file: any) => (
                  <div key={file.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg group hover:bg-gray-100 cursor-pointer" onClick={() => handleDownloadFile(file.id)}>
                    <div className="w-8 h-8 bg-white rounded flex items-center justify-center shrink-0 border border-gray-200">
                      {getFileIcon(file.originalName)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-700 truncate">{file.originalName}</p>
                      <p className="text-[10px] text-gray-400">{formatFileSize(file.fileSize)}</p>
                    </div>
                    <Download size={12} className="text-gray-300 group-hover:text-blue-500 shrink-0" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 text-center py-4">No files uploaded yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
