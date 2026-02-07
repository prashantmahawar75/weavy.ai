"use client";

import { LeftSidebar } from "@/components/workflow/left-sidebar";
import { RightSidebar } from "@/components/workflow/right-sidebar";
import { WorkflowCanvas } from "@/components/workflow/workflow-canvas";
import type { NodeType } from "@/components/workflow/left-sidebar";

export default function Home() {
  const handleAddNode = (type: NodeType) => {
    // TODO: Implement add node to canvas
    console.log("Add node:", type);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-weavy-bg font-sans">
      <LeftSidebar
        collapsed={false}
        onAddNode={handleAddNode}
        className="h-full w-56 shrink-0 border-r border-weavy-border bg-weavy-sidebar"
      />
      <div className="flex-1 min-w-0 overflow-hidden">
        <WorkflowCanvas onAddNode={handleAddNode} />
      </div>
      <RightSidebar
        collapsed={false}
        className="h-full w-72 shrink-0"
      />
    </div>
  );
}
