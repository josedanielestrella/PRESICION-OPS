"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, ChevronLeft, ChevronRight, Clock, MapPin, Trash2 } from "lucide-react";
import { useMode } from "@/modules/dashboard/context/ModeContext";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const EVENT_TYPES = [
  { value: "MEETING", label: "Meeting" },
  { value: "APPOINTMENT", label: "Appointment" },
  { value: "REMINDER", label: "Reminder" },
  { value: "DEADLINE", label: "Deadline" },
  { value: "PERSONAL", label: "Personal" },
  { value: "FAMILY", label: "Family" },
  { value: "SCHOOL", label: "School" },
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPage() {
  const { mode } = useMode();
  const [events, setEvents] = useState<any[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<"month" | "week">("month");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [form, setForm] = useState({
    title: "", description: "", startDate: "", endDate: "", eventType: "MEETING",
    allDay: false, color: "#3B82F6", location: "",
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const fetchEvents = useCallback(async () => {
    const start = new Date(year, month, 1).toISOString();
    const end = new Date(year, month + 1, 0, 23, 59, 59).toISOString();
    const res = await DashboardService.getEvents({ mode, start, end });
    setEvents(res || []);
  }, [mode, year, month]);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToday = () => setCurrentDate(new Date());

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const today = new Date();

  const calendarDays = [];
  for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const getEventsForDay = (day: number) =>
    events.filter((e) => {
      const d = new Date(e.startDate);
      return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
    });

  const openCreateForDate = (day: number) => {
    const date = new Date(year, month, day);
    setSelectedDate(date);
    const dateStr = date.toISOString().split("T")[0];
    setForm({
      title: "", description: "", startDate: `${dateStr}T09:00`, endDate: `${dateStr}T10:00`,
      eventType: "MEETING", allDay: false, color: "#3B82F6", location: "",
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await DashboardService.createEvent({ ...form, mode });
      toast.success("Event created");
      setDialogOpen(false);
      fetchEvents();
    } catch { toast.error("Something went wrong"); }
  };

  const handleDelete = async (id: string) => {
    await DashboardService.deleteEvent(id);
    toast.success("Event deleted");
    fetchEvents();
  };

  const isToday = (day: number) =>
    today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#002F49]">Calendar</h1>
        <div className="flex items-center gap-3">
          <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            <button onClick={() => setView("month")} className={cn("px-3 py-1.5 text-xs font-medium", view === "month" ? "bg-[#002F49] text-white" : "bg-white text-gray-500")}>Month</button>
            <button onClick={() => setView("week")} className={cn("px-3 py-1.5 text-xs font-medium", view === "week" ? "bg-[#002F49] text-white" : "bg-white text-gray-500")}>Week</button>
          </div>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between bg-white rounded-xl border border-gray-200 p-4">
        <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronLeft size={18} /></button>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-[#002F49]">{MONTHS[month]} {year}</h2>
          <button onClick={goToday} className="text-xs text-blue-600 hover:underline">Today</button>
        </div>
        <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronRight size={18} /></button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {/* Day Headers */}
        <div className="grid grid-cols-7 border-b border-gray-200">
          {DAYS.map((d) => (
            <div key={d} className="text-center py-2 text-xs font-semibold text-gray-500 uppercase">{d}</div>
          ))}
        </div>
        {/* Days Grid */}
        <div className="grid grid-cols-7">
          {calendarDays.map((day, i) => {
            const dayEvents = day ? getEventsForDay(day) : [];
            return (
              <div
                key={i}
                className={cn(
                  "min-h-[100px] p-1.5 border-b border-r border-gray-100 relative",
                  day ? "cursor-pointer hover:bg-gray-50" : "bg-gray-50/50"
                )}
                onClick={() => day && openCreateForDate(day)}
              >
                {day && (
                  <>
                    <span className={cn(
                      "text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full",
                      isToday(day) ? "bg-[#002F49] text-white" : "text-gray-600"
                    )}>
                      {day}
                    </span>
                    <div className="mt-1 space-y-0.5">
                      {dayEvents.slice(0, 3).map((ev) => (
                        <div
                          key={ev.id}
                          className="text-[10px] px-1.5 py-0.5 rounded truncate text-white font-medium"
                          style={{ backgroundColor: ev.color || "#3B82F6" }}
                          onClick={(e) => { e.stopPropagation(); }}
                        >
                          {ev.title}
                        </div>
                      ))}
                      {dayEvents.length > 3 && (
                        <span className="text-[10px] text-gray-400 pl-1">+{dayEvents.length - 3} more</span>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Create Event Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>New Event</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
            <div><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Start</Label><Input type="datetime-local" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required /></div>
              <div><Label>End</Label><Input type="datetime-local" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Type</Label>
                <Select value={form.eventType} onValueChange={(v) => setForm({ ...form, eventType: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{EVENT_TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>Color</Label><Input type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="h-10" /></div>
            </div>
            <div><Label>Location</Label><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Optional" /></div>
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
