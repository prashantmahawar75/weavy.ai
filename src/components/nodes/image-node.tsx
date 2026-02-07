"use client";

import { memo } from "react";
import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import { Image as ImageIcon, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export type ImageNodeData = {
  url?: string;
};

export type ImageNodeType = Node<ImageNodeData, "image">;

function ImageNodeComponent({ data }: NodeProps<ImageNodeType>) {
  return (
    <div
      className={cn(
        "min-w-[220px] rounded-md border border-[#2a2a2a] bg-[#121212] shadow-lg",
        "overflow-hidden"
      )}
    >
      <div className="flex items-center justify-between border-b border-[#2a2a2a] px-3 py-2">
        <div className="flex items-center gap-2">
          <ImageIcon className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">
            Upload Image
          </span>
        </div>
        <button className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
      <div className="p-3">
        <div className="flex aspect-video w-full items-center justify-center rounded border border-dashed border-[#2a2a2a] bg-secondary/30">
          {data.url ? (
            <img
              src={data.url}
              alt="Upload"
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <span className="text-xs text-muted-foreground">
              Drop image or click to upload
            </span>
          )}
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="!h-2.5 !w-2.5 !border-2 !border-[#121212] !bg-primary"
      />
    </div>
  );
}

export const ImageNode = memo(ImageNodeComponent);
