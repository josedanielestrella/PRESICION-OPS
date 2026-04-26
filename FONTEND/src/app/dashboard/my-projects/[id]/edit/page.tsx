"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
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
import { toast } from "react-toastify";

const SERVICE_TYPES = [
  "Accounting", "Bookkeeping", "Tax Preparation", "Payroll",
  "Business Consulting", "Administration", "Project Management", "Other",
];

export default function EditMyProjectPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", serviceType: "", notes: "" });

  useEffect(() => {
    if (!id) return;
    DashboardService.getCustomerProject(id).then((project) => {
      if (project) {
        setForm({
          title: project.title,
          description: project.description || "",
          serviceType: project.serviceType || "",
          notes: project.notes || "",
        });
      }
      setLoading(false);
    });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error("Title is required"); return; }
    setSaving(true);
    try {
      await DashboardService.updateCustomerProject(id, form);
      toast.success("Project updated");
      router.push(`/dashboard/my-projects/${id}`);
    } catch { toast.error("Something went wrong"); }
    finally { setSaving(false); }
  };

  if (loading) {
    return <div className="space-y-6 animate-pulse"><div className="h-8 w-48 bg-gray-200 rounded" /><div className="h-96 bg-gray-200 rounded-xl" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push(`/dashboard/my-projects/${id}`)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft size={18} className="text-gray-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#002F49]">Edit Project</h1>
            <p className="text-sm text-gray-500">Update your project details</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <div>
            <Label>Project Title *</Label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1" required />
          </div>
          <div>
            <Label>Service Type</Label>
            <Select value={form.serviceType} onValueChange={(v) => setForm({ ...form, serviceType: v })}>
              <SelectTrigger className="mt-1"><SelectValue placeholder="Select a service" /></SelectTrigger>
              <SelectContent>{SERVICE_TYPES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={5} className="mt-1" />
          </div>
          <div>
            <Label>Additional Notes & Deadlines</Label>
            <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} className="mt-1" />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <button type="button" onClick={() => router.push(`/dashboard/my-projects/${id}`)} className="px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button type="submit" disabled={saving} className="flex items-center gap-2 bg-[#002F49] text-white px-6 py-2.5 rounded-lg hover:bg-[#003d5c] text-sm font-medium disabled:opacity-50">
              <Save size={16} /> {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
