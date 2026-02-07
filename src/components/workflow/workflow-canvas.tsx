"use client";

import { useCallback } from "react";
import {
  ReactFlow,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  addEdge,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
  type Connection,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ImageNode } from "@/components/nodes/image-node";
import type { LeftSidebarProps } from "./left-sidebar";

const nodeTypes = { image: ImageNode } as const;

const INITIAL_NODES = [{ id: "1", type: "image", position: { x: 100, y: 100 }, data: {} }];
const INITIAL_EDGES: never[] = [];

interface WorkflowCanvasProps {
  onAddNode: LeftSidebarProps["onAddNode"];
}

function WorkflowCanvasInner({ onAddNode: _onAddNode }: WorkflowCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-full w-full bg-weavy-canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        style={{ background: "#0F0F0F" }}
        defaultEdgeOptions={{
          type: "smoothstep",
          animated: true,
          style: { stroke: "hsl(262 83% 58%)", strokeWidth: 2 },
        }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#2A2A2A"
          className="opacity-60"
        />
        <Controls className="!border-weavy-border !bg-weavy-card !shadow-lg" showInteractive={false} />
        <MiniMap className="!border-weavy-border !bg-weavy-card" nodeColor="#2A2A2A" maskColor="rgba(11, 11, 11, 0.8)" />
      </ReactFlow>
    </div>
  );
}

export function WorkflowCanvas(props: WorkflowCanvasProps) {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner {...props} />
    </ReactFlowProvider>
  );
}
