"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Users,
  Trash2,
  Edit3,
  Mail,
  Phone,
  Building,
  MoreVertical,
  ChevronRight,
  CheckSquare,
  FolderKanban,
} from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "react-toastify";

export default function ClientsPage() {
  const router = useRouter();
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", notes: "" });

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await DashboardService.getClients(search || undefined);
    setClients(res || []);
    setLoading(false);
  }, [search]);

  useEffect(() => { fetch(); }, [fetch]);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", email: "", phone: "", company: "", notes: "" });
    setDialogOpen(true);
  };

  const openEdit = (c: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditing(c);
    setForm({ name: c.name, email: c.email || "", phone: c.phone || "", company: c.company || "", notes: c.notes || "" });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await DashboardService.updateClient(editing.id, form);
        toast.success("Client updated");
      } else {
        await DashboardService.createClient(form);
        toast.success("Client added");
      }
      setDialogOpen(false);
      fetch();
    } catch { toast.error("Something went wrong"); }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Delete this client?")) return;
    await DashboardService.deleteClient(id);
    toast.success("Client deleted");
    fetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#002F49]">Clients & Contacts</h1>
          <p className="text-sm text-gray-500 mt-1">{clients.length} client{clients.length !== 1 ? "s" : ""} — click to view details</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 bg-[#002F49] text-white px-4 py-2.5 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium">
          <Plus size={16} /> Add Client
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <Input placeholder="Search clients..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-20 bg-gray-200 rounded-xl animate-pulse" />)}</div>
      ) : clients.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Users size={48} className="text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No clients yet</h3>
          <p className="text-sm text-gray-400 mb-4">Add your first client to start tracking projects and tasks</p>
          <button onClick={openCreate} className="text-sm bg-[#002F49] text-white px-4 py-2 rounded-lg hover:bg-[#003d5c]">Add Your First Client</button>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
          {clients.map((client) => (
            <div
              key={client.id}
              onClick={() => router.push(`/dashboard/clients/${client.id}`)}
              className="flex items-center gap-4 p-4 hover:bg-blue-50/50 transition-colors cursor-pointer group"
            >
              <Avatar className="h-11 w-11 shrink-0">
                <AvatarFallback className="text-xs bg-[#002F49] text-white font-bold">
                  {client.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800">{client.name}</p>
                <div className="flex items-center gap-4 mt-1 flex-wrap">
                  {client.company && <span className="text-xs text-gray-400 flex items-center gap-1"><Building size={10} /> {client.company}</span>}
                  {client.email && <span className="text-xs text-gray-400 flex items-center gap-1"><Mail size={10} /> {client.email}</span>}
                  {client.phone && <span className="text-xs text-gray-400 flex items-center gap-1"><Phone size={10} /> {client.phone}</span>}
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400 shrink-0">
                <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded"><CheckSquare size={12} /> {client._count?.tasks || 0}</span>
                <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded"><FolderKanban size={12} /> {client._count?.projects || 0}</span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger onClick={(e) => e.stopPropagation()} className="p-1.5 opacity-0 group-hover:opacity-100 transition-opacity outline-none">
                  <MoreVertical size={16} className="text-gray-400" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={(e) => openEdit(client, e as any)}><Edit3 size={14} className="mr-2" /> Edit</DropdownMenuItem>
                  <DropdownMenuItem onClick={(e) => handleDelete(client.id, e as any)} className="text-red-600"><Trash2 size={14} className="mr-2" /> Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 transition-colors shrink-0" />
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{editing ? "Edit Client" : "Add Client"}</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label>Full Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Sarah Johnson" required /></div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="client@example.com" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="(555) 123-4567" /></div>
              <div><Label>Company</Label><Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company LLC" /></div>
            </div>
            <div><Label>Notes</Label><Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Any notes about this client..." rows={3} /></div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setDialogOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm bg-[#002F49] text-white rounded-lg hover:bg-[#003d5c] font-medium">{editing ? "Update" : "Add Client"}</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
