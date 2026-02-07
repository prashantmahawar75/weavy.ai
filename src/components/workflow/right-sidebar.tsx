"use client";

import { History } from "lucide-react";
import { cn } from "@/lib/utils";

interface RightSidebarProps {
  collapsed?: boolean;
  className?: string;
}

export function RightSidebar({ collapsed = false, className }: RightSidebarProps) {
  return (
    <aside
      className={cn(
        "flex flex-col border-l border-weavy-border bg-weavy-sidebar transition-all duration-200 shrink-0",
        collapsed ? "w-14" : "w-72",
        className
      )}
    >
      <div className="flex h-12 items-center border-b border-weavy-border px-4 shrink-0">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-sm font-medium text-foreground">Workflow History</h2>
          </div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        {!collapsed && (
          <div className="space-y-2 text-sm text-muted-foreground">
            <p className="text-xs">Workflow runs will appear here.</p>
          </div>
        )}
      </div>
    </aside>
  );
}
