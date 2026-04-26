"use client";

import { useEffect, useState, useCallback } from "react";
import {
  UserPlus,
  Trash2,
  Edit3,
  MoreVertical,
  Shield,
  ShieldCheck,
  User,
  KeyRound,
  Power,
  PowerOff,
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const ROLE_OPTIONS = [
  { value: "ADMIN", label: "Admin", desc: "Full access to everything", icon: ShieldCheck, color: "bg-red-100 text-red-700" },
  { value: "TEAM_MEMBER", label: "Team Member", desc: "Can view and manage tasks", icon: Shield, color: "bg-blue-100 text-blue-700" },
  { value: "CUSTOMER", label: "Customer", desc: "Client portal access only", icon: User, color: "bg-green-100 text-green-700" },
];

export default function TeamPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [resetTarget, setResetTarget] = useState<any>(null);
  const [newPassword, setNewPassword] = useState("");
  const [form, setForm] = useState({
    name: "",
    lName: "",
    email: "",
    password: "",
    role: "CUSTOMER",
  });

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await DashboardService.getTeamMembers();
    setMembers(res || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", lName: "", email: "", password: "", role: "CUSTOMER" });
    setDialogOpen(true);
  };

  const openEdit = (m: any) => {
    setEditing(m);
    setForm({
      name: m.name,
      lName: m.lName,
      email: m.email,
      password: "",
      role: m.roles?.[0] || "CUSTOMER",
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await DashboardService.updateTeamMember(editing.id, {
          name: form.name,
          lName: form.lName,
          roles: [form.role],
        });
        toast.success("Member updated");
      } else {
        await DashboardService.addTeamMember({
          name: form.name,
          lName: form.lName,
          email: form.email,
          password: form.password,
          roles: [form.role],
        });
        toast.success("Member added");
      }
      setDialogOpen(false);
      fetch();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleToggleActive = async (m: any) => {
    await DashboardService.updateTeamMember(m.id, { isActive: !m.isActive });
    toast.success(m.isActive ? "Member deactivated" : "Member activated");
    fetch();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Permanently delete this user? This cannot be undone.")) return;
    await DashboardService.removeTeamMember(id);
    toast.success("Member removed");
    fetch();
  };

  const handleResetPassword = async () => {
    if (!newPassword || newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    await DashboardService.resetMemberPassword(resetTarget.id, newPassword);
    toast.success("Password reset");
    setResetDialogOpen(false);
    setNewPassword("");
  };

  const roleInfo = (roles: string[]) => {
    const r = roles?.[0] || "CUSTOMER";
    return ROLE_OPTIONS.find((o) => o.value === r) || ROLE_OPTIONS[2];
  };

  const admins = members.filter((m) => m.roles?.includes("ADMIN"));
  const teamMembers = members.filter((m) => m.roles?.includes("TEAM_MEMBER"));
  const customers = members.filter((m) => m.roles?.includes("CUSTOMER"));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#002F49]">Team & Users</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage team members, clients, and access roles
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-[#002F49] text-white px-4 py-2.5 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium"
        >
          <UserPlus size={16} /> Add Member
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-[#002F49]">{admins.length}</p>
          <p className="text-xs text-gray-500 mt-1">Admins</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{teamMembers.length}</p>
          <p className="text-xs text-gray-500 mt-1">Team Members</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{customers.length}</p>
          <p className="text-xs text-gray-500 mt-1">Customers</p>
        </div>
      </div>

      {/* Members List */}
      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-20 bg-gray-200 rounded-xl animate-pulse" />)}</div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 p-4 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wide">
            <span>User</span>
            <span className="w-28 text-center">Role</span>
            <span className="w-20 text-center">Status</span>
            <span className="w-24 text-center">Joined</span>
            <span className="w-10" />
          </div>

          {members.length === 0 ? (
            <div className="p-12 text-center text-gray-400">No team members yet</div>
          ) : (
            <div className="divide-y divide-gray-100">
              {members.map((member) => {
                const role = roleInfo(member.roles);
                return (
                  <div key={member.id} className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 p-4 items-center hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar className="h-10 w-10 shrink-0">
                        <AvatarFallback className={cn("text-xs font-bold", !member.isActive && "opacity-50")}>
                          {member.name?.[0]}{member.lName?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className={cn("text-sm font-semibold text-gray-800 truncate", !member.isActive && "text-gray-400")}>
                          {member.name} {member.lName}
                        </p>
                        <p className="text-xs text-gray-400 truncate">{member.email}</p>
                      </div>
                    </div>
                    <span className={cn("text-[10px] px-2.5 py-1 rounded-full font-semibold w-28 text-center", role.color)}>
                      {role.label}
                    </span>
                    <span className={cn("text-[10px] px-2.5 py-1 rounded-full font-semibold w-20 text-center", member.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500")}>
                      {member.isActive ? "Active" : "Inactive"}
                    </span>
                    <span className="text-xs text-gray-400 w-24 text-center">
                      {new Date(member.createdAt).toLocaleDateString()}
                    </span>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="p-1.5 opacity-0 group-hover:opacity-100 transition-opacity outline-none">
                        <MoreVertical size={16} className="text-gray-400" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem onClick={() => openEdit(member)}>
                          <Edit3 size={14} className="mr-2" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setResetTarget(member); setResetDialogOpen(true); }}>
                          <KeyRound size={14} className="mr-2" /> Reset Password
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleToggleActive(member)}>
                          {member.isActive ? <PowerOff size={14} className="mr-2" /> : <Power size={14} className="mr-2" />}
                          {member.isActive ? "Deactivate" : "Activate"}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleDelete(member.id)} className="text-red-600">
                          <Trash2 size={14} className="mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Member" : "Add New Member"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div><Label>First Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
              <div><Label>Last Name</Label><Input value={form.lName} onChange={(e) => setForm({ ...form, lName: e.target.value })} required /></div>
            </div>
            {!editing && (
              <>
                <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
                <div><Label>Password</Label><Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} /></div>
              </>
            )}
            <div>
              <Label>Role</Label>
              <div className="grid grid-cols-1 gap-2 mt-2">
                {ROLE_OPTIONS.map((role) => (
                  <label
                    key={role.value}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all",
                      form.role === role.value ? "border-[#002F49] bg-blue-50/50" : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={form.role === role.value}
                      onChange={() => setForm({ ...form, role: role.value })}
                      className="hidden"
                    />
                    <role.icon size={18} className={form.role === role.value ? "text-[#002F49]" : "text-gray-400"} />
                    <div>
                      <p className="text-sm font-medium">{role.label}</p>
                      <p className="text-xs text-gray-400">{role.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setDialogOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm bg-[#002F49] text-white rounded-lg hover:bg-[#003d5c] font-medium">{editing ? "Update" : "Add Member"}</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Reset Password Dialog */}
      <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-gray-500">
            Set a new password for <strong>{resetTarget?.name} {resetTarget?.lName}</strong>
          </p>
          <div><Label>New Password</Label><Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} minLength={6} /></div>
          <div className="flex justify-end gap-2">
            <button onClick={() => setResetDialogOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={handleResetPassword} className="px-4 py-2 text-sm bg-[#002F49] text-white rounded-lg hover:bg-[#003d5c] font-medium">Reset Password</button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
