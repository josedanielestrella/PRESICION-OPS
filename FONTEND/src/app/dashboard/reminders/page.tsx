"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Bell, BellOff, Trash2, Clock, CheckCircle2 } from "lucide-react";
import { useMode } from "@/modules/dashboard/context/ModeContext";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

export default function RemindersPage() {
  const { mode } = useMode();
  const [reminders, setReminders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ title: "", notes: "", remindAt: "" });
  const [showRead, setShowRead] = useState(false);

  const fetch = useCallback(async () => {
    setLoading(true);
    const params: Record<string, string> = { mode };
    if (!showRead) params.unreadOnly = "true";
    const res = await DashboardService.getReminders(params);
    setReminders(res || []);
    setLoading(false);
  }, [mode, showRead]);

  useEffect(() => { fetch(); }, [fetch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await DashboardService.createReminder({ ...form, mode });
      toast.success("Reminder created");
      setDialogOpen(false);
      fetch();
    } catch { toast.error("Something went wrong"); }
  };

  const markRead = async (id: string) => {
    await DashboardService.markReminderRead(id);
    fetch();
  };

  const handleDelete = async (id: string) => {
    await DashboardService.deleteReminder(id);
    toast.success("Reminder deleted");
    fetch();
  };

  const isPast = (date: string) => new Date(date) < new Date();
  const isUpcoming = (date: string) => {
    const d = new Date(date);
    const now = new Date();
    const diff = d.getTime() - now.getTime();
    return diff > 0 && diff < 86400000;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#002F49]">Reminders</h1>
          <p className="text-sm text-gray-500 mt-1">{reminders.filter((r) => !r.isRead).length} active</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowRead(!showRead)}
            className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
          >
            {showRead ? <BellOff size={14} /> : <Bell size={14} />}
            {showRead ? "Hide read" : "Show all"}
          </button>
          <button
            onClick={() => { setForm({ title: "", notes: "", remindAt: "" }); setDialogOpen(true); }}
            className="flex items-center gap-2 bg-[#002F49] text-white px-4 py-2 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium"
          >
            <Plus size={16} /> Add Reminder
          </button>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-16 bg-gray-200 rounded-xl animate-pulse" />)}</div>
      ) : reminders.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Bell size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 mb-2">No reminders</p>
          <button
            onClick={() => { setForm({ title: "", notes: "", remindAt: "" }); setDialogOpen(true); }}
            className="text-sm text-blue-600 hover:underline"
          >
            Create a reminder
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={cn(
                "bg-white rounded-xl border p-4 flex items-center gap-4 transition-all hover:shadow-sm",
                reminder.isRead ? "border-gray-100 opacity-60" : "border-gray-200",
                isPast(reminder.remindAt) && !reminder.isRead && "border-l-4 border-l-red-400",
                isUpcoming(reminder.remindAt) && !reminder.isRead && "border-l-4 border-l-yellow-400"
              )}
            >
              <button
                onClick={() => !reminder.isRead && markRead(reminder.id)}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors",
                  reminder.isRead
                    ? "bg-green-100 text-green-600"
                    : "bg-gray-100 text-gray-400 hover:bg-green-50 hover:text-green-500"
                )}
              >
                <CheckCircle2 size={18} />
              </button>
              <div className="flex-1 min-w-0">
                <p className={cn("text-sm font-medium", reminder.isRead && "line-through text-gray-400")}>
                  {reminder.title}
                </p>
                {reminder.notes && <p className="text-xs text-gray-400 mt-0.5 truncate">{reminder.notes}</p>}
                {reminder.task && <p className="text-xs text-blue-500 mt-0.5">Task: {reminder.task.title}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={cn(
                  "text-xs flex items-center gap-1",
                  isPast(reminder.remindAt) ? "text-red-500" : "text-gray-400"
                )}>
                  <Clock size={12} />
                  {new Date(reminder.remindAt).toLocaleDateString()} {new Date(reminder.remindAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
                <button onClick={() => handleDelete(reminder.id)} className="p-1.5 hover:bg-red-50 rounded text-gray-300 hover:text-red-400">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>New Reminder</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
            <div><Label>Notes</Label><Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} /></div>
            <div><Label>Remind At</Label><Input type="datetime-local" value={form.remindAt} onChange={(e) => setForm({ ...form, remindAt: e.target.value })} required /></div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setDialogOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm bg-[#002F49] text-white rounded-lg hover:bg-[#003d5c] font-medium">Create</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
