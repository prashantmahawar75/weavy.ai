"use client";

import { Type, Image, Video, Brain, Crop, Film } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const QUICK_ACCESS_NODES = [
  { id: "text", label: "Text", icon: Type },
  { id: "image", label: "Image", icon: Image },
  { id: "video", label: "Video", icon: Video },
  { id: "llm", label: "LLM", icon: Brain },
  { id: "crop", label: "Crop", icon: Crop },
  { id: "extract", label: "Extract", icon: Film },
] as const;

export type NodeType = (typeof QUICK_ACCESS_NODES)[number]["id"];

export interface LeftSidebarProps {
  collapsed?: boolean;
  onAddNode: (type: NodeType) => void;
  className?: string;
}

export function LeftSidebar({
  collapsed = false,
  onAddNode,
  className,
}: LeftSidebarProps) {
  return (
    <aside
      className={cn(
        "flex flex-col border-r border-weavy-border bg-weavy-sidebar transition-all duration-200",
        collapsed ? "w-14" : "w-56",
        className
      )}
    >
      <div className="flex h-12 items-center border-b border-weavy-border px-3">
        {!collapsed && (
          <h2 className="text-sm font-medium text-foreground">
            Quick Access
          </h2>
        )}
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-2">
        {QUICK_ACCESS_NODES.map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            variant="ghost"
            size="sm"
            className={cn(
              "h-10 justify-start gap-2 font-normal",
              collapsed && "justify-center px-0"
            )}
            onClick={() => onAddNode(id)}
          >
            <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
            {!collapsed && <span>{label}</span>}
          </Button>
        ))}
      </nav>
    </aside>
  );
}
