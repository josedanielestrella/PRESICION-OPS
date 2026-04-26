"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Edit3, ListTodo, MoreVertical, Check, X } from "lucide-react";
import { useMode } from "@/modules/dashboard/context/ModeContext";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";

const ICONS = ["📝", "🛒", "📋", "🏠", "❤️", "🎯", "📦", "🍽️", "💊", "🏃"];

export default function ListsPage() {
  const { mode } = useMode();
  const [lists, setLists] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: "", icon: "📝" });
  const [newItems, setNewItems] = useState<Record<string, string>>({});

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await DashboardService.getLists(mode);
    setLists(res || []);
    setLoading(false);
  }, [mode]);

  useEffect(() => { fetch(); }, [fetch]);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", icon: "📝" });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await DashboardService.updateList(editing.id, form);
        toast.success("List updated");
      } else {
        await DashboardService.createList({ ...form, mode });
        toast.success("List created");
      }
      setDialogOpen(false);
      fetch();
    } catch { toast.error("Something went wrong"); }
  };

  const handleDeleteList = async (id: string) => {
    if (!confirm("Delete this list and all items?")) return;
    await DashboardService.deleteList(id);
    toast.success("List deleted");
    fetch();
  };

  const addItem = async (listId: string) => {
    const content = newItems[listId]?.trim();
    if (!content) return;
    await DashboardService.addListItem(listId, { content });
    setNewItems({ ...newItems, [listId]: "" });
    fetch();
  };

  const toggleItem = async (itemId: string, isChecked: boolean) => {
    await DashboardService.updateListItem(itemId, { isChecked: !isChecked });
    fetch();
  };

  const deleteItem = async (itemId: string) => {
    await DashboardService.deleteListItem(itemId);
    fetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#002F49]">Lists</h1>
          <p className="text-sm text-gray-500 mt-1">Shopping, errands, and more</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 bg-[#002F49] text-white px-4 py-2 rounded-lg hover:bg-[#003d5c] transition-colors text-sm font-medium">
          <Plus size={16} /> New List
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{[1, 2].map((i) => <div key={i} className="h-48 bg-gray-200 rounded-xl animate-pulse" />)}</div>
      ) : lists.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <ListTodo size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 mb-2">No lists yet</p>
          <button onClick={openCreate} className="text-sm text-blue-600 hover:underline">Create your first list</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lists.map((list) => (
            <div key={list.id} className="bg-white rounded-xl border border-gray-200 p-5 group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{list.icon || "📝"}</span>
                  <h3 className="font-semibold text-[#002F49]">{list.name}</h3>
                  <span className="text-xs text-gray-400">
                    {list.items?.filter((i: any) => i.isChecked).length}/{list.items?.length || 0}
                  </span>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger className="p-1 opacity-0 group-hover:opacity-100 transition-opacity outline-none">
                    <MoreVertical size={16} className="text-gray-400" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => { setEditing(list); setForm({ name: list.name, icon: list.icon || "📝" }); setDialogOpen(true); }}>
                      <Edit3 size={14} className="mr-2" /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDeleteList(list.id)} className="text-red-600"><Trash2 size={14} className="mr-2" /> Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Items */}
              <div className="space-y-1 mb-3">
                {list.items?.map((item: any) => (
                  <div key={item.id} className="flex items-center gap-2 group/item py-1">
                    <Checkbox checked={item.isChecked} onCheckedChange={() => toggleItem(item.id, item.isChecked)} />
                    <span className={cn("text-sm flex-1", item.isChecked && "line-through text-gray-400")}>{item.content}</span>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="p-0.5 opacity-0 group-hover/item:opacity-100 hover:text-red-400 transition-opacity"
                    >
                      <X size={14} className="text-gray-300" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Item */}
              <div className="flex gap-2">
                <Input
                  placeholder="Add item..."
                  value={newItems[list.id] || ""}
                  onChange={(e) => setNewItems({ ...newItems, [list.id]: e.target.value })}
                  onKeyDown={(e) => e.key === "Enter" && addItem(list.id)}
                  className="h-8 text-sm"
                />
                <button
                  onClick={() => addItem(list.id)}
                  className="px-3 h-8 bg-gray-100 hover:bg-gray-200 rounded-md text-xs font-medium text-gray-600 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>{editing ? "Edit List" : "New List"}</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
            <div>
              <Label>Icon</Label>
              <div className="flex gap-2 mt-1 flex-wrap">
                {ICONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setForm({ ...form, icon })}
                    className={cn(
                      "w-9 h-9 flex items-center justify-center rounded-lg border-2 text-lg transition-all",
                      form.icon === icon ? "border-[#002F49] bg-gray-50" : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    {icon}
                  </button>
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
