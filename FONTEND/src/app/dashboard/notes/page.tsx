"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Search, StickyNote, Pin, Trash2, Edit3, MoreVertical } from "lucide-react";
import { useMode } from "@/modules/dashboard/context/ModeContext";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const COLORS = ["#FFFFFF", "#FEF3C7", "#DCFCE7", "#DBEAFE", "#FCE7F3", "#F3E8FF", "#FEE2E2"];

export default function NotesPage() {
  const { mode } = useMode();
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ title: "", content: "", color: "#FFFFFF", isPinned: false });

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await DashboardService.getNotes({ mode, ...(search ? { search } : {}) });
    setNotes(res || []);
    setLoading(false);
  }, [mode, search]);

  useEffect(() => { fetch(); }, [fetch]);

  const openCreate = () => {
    setEditing(null);
    setForm({ title: "", content: "", color: "#FFFFFF", isPinned: false });
    setDialogOpen(true);
  };

  const openEdit = (n: any) => {
    setEditing(n);
    setForm({ title: n.title, content: n.content || "", color: n.color || "#FFFFFF", isPinned: n.isPinned });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await DashboardService.updateNote(editing.id, form);
        toast.success("Note updated");
      } else {
        await DashboardService.createNote({ ...form, mode });
        toast.success("Note created");
      }
      setDialogOpen(false);
      fetch();
    } catch { toast.error("Something went wrong"); }
  };

  const togglePin = async (note: any) => {
    await DashboardService.updateNote(note.id, { isPinned: !note.isPinned });
    fetch();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this note?")) return;
    await DashboardService.deleteNote(id);
    toast.success("Note deleted");
    fetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#002F49]">Notes & Quick Capture</h1>
          <p className="text-sm text-gray-500 mt-1">{notes.length} note{notes.length !== 1 ? "s" : ""}</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 bg-[#002F49] text-white px-4 py-2 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium">
          <Plus size={16} /> New Note
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <Input placeholder="Search notes..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <div key={i} className="h-40 bg-gray-200 rounded-xl animate-pulse" />)}
        </div>
      ) : notes.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <StickyNote size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 mb-2">No notes yet</p>
          <button onClick={openCreate} className="text-sm text-blue-600 hover:underline">Create your first note</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <div
              key={note.id}
              className="rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow group relative"
              style={{ backgroundColor: note.color || "#FFFFFF" }}
            >
              {note.isPinned && (
                <Pin size={14} className="absolute top-3 right-3 text-[#002F49] fill-[#002F49]" />
              )}
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-[#002F49] text-sm pr-6">{note.title}</h3>
                <DropdownMenu>
                  <DropdownMenuTrigger className="p-1 opacity-0 group-hover:opacity-100 transition-opacity outline-none">
                    <MoreVertical size={14} className="text-gray-400" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => openEdit(note)}><Edit3 size={14} className="mr-2" /> Edit</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => togglePin(note)}><Pin size={14} className="mr-2" /> {note.isPinned ? "Unpin" : "Pin"}</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDelete(note.id)} className="text-red-600"><Trash2 size={14} className="mr-2" /> Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              {note.content && (
                <p className="text-xs text-gray-600 whitespace-pre-wrap line-clamp-6">{note.content}</p>
              )}
              <p className="text-[10px] text-gray-400 mt-3">
                {new Date(note.updatedAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{editing ? "Edit Note" : "New Note"}</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
            <div><Label>Content</Label><Textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={6} placeholder="Write your note..." /></div>
            <div>
              <Label>Color</Label>
              <div className="flex gap-2 mt-1">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({ ...form, color: c })}
                    className={cn(
                      "w-7 h-7 rounded-full border-2 transition-all",
                      form.color === c ? "border-[#002F49] scale-110" : "border-gray-200"
                    )}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setDialogOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm bg-[#002F49] text-white rounded-lg hover:bg-[#003d5c] font-medium">{editing ? "Update" : "Create"}</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
