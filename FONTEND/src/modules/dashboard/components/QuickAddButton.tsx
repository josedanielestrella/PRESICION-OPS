"use client";

import { useState } from "react";
import { Plus, CheckSquare, StickyNote, Calendar, FolderKanban } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMode } from "../context/ModeContext";

interface QuickAddButtonProps {
  onAddTask?: () => void;
  onAddNote?: () => void;
  onAddEvent?: () => void;
  onAddProject?: () => void;
}

export default function QuickAddButton({
  onAddTask,
  onAddNote,
  onAddEvent,
  onAddProject,
}: QuickAddButtonProps) {
  const { isBusiness } = useMode();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="fixed bottom-6 right-6 z-30 bg-[#FECA39] hover:bg-[#e5b632] text-[#002F49] rounded-full p-4 shadow-lg transition-all hover:scale-105 outline-none">
        <Plus size={24} strokeWidth={2.5} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side="top" className="mb-2 w-48">
        <DropdownMenuItem onClick={onAddTask} className="cursor-pointer">
          <CheckSquare size={16} className="mr-2" /> New Task
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onAddNote} className="cursor-pointer">
          <StickyNote size={16} className="mr-2" /> New Note
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onAddEvent} className="cursor-pointer">
          <Calendar size={16} className="mr-2" /> New Event
        </DropdownMenuItem>
        {isBusiness && (
          <DropdownMenuItem onClick={onAddProject} className="cursor-pointer">
            <FolderKanban size={16} className="mr-2" /> New Project
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
