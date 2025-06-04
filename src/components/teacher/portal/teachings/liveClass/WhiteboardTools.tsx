"use client";

import { cn } from "@/lib/utils";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { ChevronDown, ChevronUp, Circle, Eraser, Hand, ImageIcon, Pencil, Redo, Square, Trash2, Type, Undo } from "lucide-react";
import { useEffect, useState } from "react";

interface WhiteboardToolbarProps {
  isVertical?: boolean; // Optional: display toolbar vertically
}

type ToolType = "selector" | "pencil" | "eraser" | "rectangle" | "ellipse" | "text" | "image";

const WhiteboardToolbar = ({ isVertical = false }: WhiteboardToolbarProps) => {
  const [activeTool, setActiveTool] = useState<ToolType>("pencil");
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [strokeColor, setStrokeColor] = useState("#000000");
  const [isCollapsed, setIsCollapsed] = useState(false);

  const { whiteboardRoom: room } = useLiveClassStore();
  // Set the active tool in the SDK when it changes
  useEffect(() => {
    if (!room) return;

    // Access the room's state
    const memberState = room.state.memberState;

    // Set the active tool based on the selected tool
    switch (activeTool) {
      case "selector":
        room.setMemberState({ currentApplianceName: "selector" });
        break;
      case "pencil":
        room.setMemberState({
          currentApplianceName: "pencil",
          strokeWidth,
          strokeColor,
        });
        break;
      case "eraser":
        room.setMemberState({ currentApplianceName: "eraser" });
        break;
      case "rectangle":
        room.setMemberState({
          currentApplianceName: "rectangle",
          strokeWidth,
          strokeColor,
        });
        break;
      case "ellipse":
        room.setMemberState({
          currentApplianceName: "ellipse",
          strokeWidth,
          strokeColor,
        });
        break;
      case "text":
        room.setMemberState({ currentApplianceName: "text" });
        break;
      case "image":
        // Image tool typically opens a file picker
        // This is handled separately in the handleImageUpload function
        break;
      default:
        break;
    }
  }, [room, activeTool, strokeWidth, strokeColor]);

  // Handle image upload
  const handleImageUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file && room) {
        try {
          // Convert file to base64
          const reader = new FileReader();
          reader.onload = async (event) => {
            const base64 = event.target?.result as string;

            // Insert the image
            // Note: The exact method might differ based on SDK version
            if (room.insertImage) {
              const { width, height } = await getImageSize(base64);
              room.insertImage({
                src: base64,
                width,
                height,
              });
            } else if (room.insertImageElement) {
              // Alternative method for newer versions
              room.insertImageElement(base64);
            }
          };
          reader.readAsDataURL(file);
        } catch (error) {
          console.error("Failed to upload image:", error);
        }
      }
    };
    input.click();
  };

  // Helper function to get image dimensions
  const getImageSize = (src: string): Promise<{ width: number; height: number }> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.width, height: img.height });
      };
      img.src = src;
    });
  };

  // Handle undo/redo
  const handleUndo = () => {
      if (room && room.undo) {
        room.undo();
      }
  };

  const handleRedo = () => {
      if (room && room.redo) {
        room.redo();
      }
  };

  // Handle clear all
  const handleClearAll = () => {
    if (room && room.cleanCurrentScene) {
      // Show confirmation dialog
      if (window.confirm("Are you sure you want to clear the whiteboard?")) {
        room.cleanCurrentScene();
      }
    }
  };

  // Toolbar button component
  const ToolbarButton = ({
    tool,
    icon: Icon,
    onClick,
  }: {
    tool: ToolType | "undo" | "redo" | "clear";
    icon: any;
    onClick?: () => void;
  }) => (
    <button
      className={cn(
        "p-2 rounded-md transition-colors",
        activeTool === tool ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-700",
      )}
      onClick={() => {
        if (onClick) {
          onClick();
        } else if (tool !== "undo" && tool !== "redo" && tool !== "clear") {
          setActiveTool(tool);
        }
      }}
      title={tool.charAt(0).toUpperCase() + tool.slice(1)}
    >
      <Icon size={20} />
    </button>
  );

  // Color picker component
  const ColorPicker = () => (
    <div className="flex flex-col items-center justify-center gap-1 p-2">
      {["#000000", "#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF"].map((color) => (
        <button
          key={color}
          className={cn("w-5 h-5 rounded-full border", strokeColor === color ? "ring-2 ring-blue-500" : "")}
          style={{ backgroundColor: color }}
          onClick={() => setStrokeColor(color)}
          title={color}
        />
      ))}
    </div>
  );

  // Stroke width picker
  const StrokeWidthPicker = () => (
    <div className="flex items-center gap-2 p-2">
      <input
        type="range"
        min="1"
        max="10"
        value={strokeWidth}
        onChange={(e) => setStrokeWidth(Number(e.target.value))}
        className="w-full"
      />
      <span className="text-xs text-gray-600">{strokeWidth}px</span>
    </div>
  );

  // Toggle button for collapsing/expanding
  const ToggleButton = () => (
    <button
      className="p-2 rounded-md hover:bg-gray-100 text-gray-700"
      onClick={() => setIsCollapsed(!isCollapsed)}
      title={isCollapsed ? "Expand" : "Collapse"}
    >
      {isCollapsed ? (
        isVertical ? (
          <ChevronDown size={20} />
        ) : (
          <ChevronUp size={20} />
        )
      ) : isVertical ? (
        <ChevronUp size={20} />
      ) : (
        <ChevronDown size={20} />
      )}
    </button>
  );

  return (
    <div className={cn("bg-white rounded-lg", isVertical ? "flex flex-col items-center p-2 gap-2" : "p-2")}>
      {!isCollapsed && (
        <>
          <div className={cn("flex gap-1", isVertical ? "flex-col" : "flex-row")}>
            <ToolbarButton tool="selector" icon={Hand} />
            <ToolbarButton tool="pencil" icon={Pencil} />
            <ToolbarButton tool="eraser" icon={Eraser} />
            <ToolbarButton tool="rectangle" icon={Square} />
            <ToolbarButton tool="ellipse" icon={Circle} />
            <ToolbarButton tool="text" icon={Type} />
            <ToolbarButton tool="image" icon={ImageIcon} onClick={handleImageUpload} />
          </div>

          {!isVertical && <div className="h-px bg-gray-200 my-2" />}

          <div className={cn("flex gap-1", isVertical ? "flex-col" : "flex-row")}>
            <ToolbarButton tool="undo" icon={Undo} onClick={handleUndo} />
            <ToolbarButton tool="redo" icon={Redo} onClick={handleRedo} />
            <ToolbarButton tool="clear" icon={Trash2} onClick={handleClearAll} />
          </div>

          {!isVertical && <div className="h-px bg-gray-200 my-2" />}

          {/* Color and stroke width controls */}
          {activeTool !== "eraser" && activeTool !== "selector" && (
            <div className={isVertical ? "" : "flex items-center gap-2"}>
              <ColorPicker />
              {/* <StrokeWidthPicker /> */}
            </div>
          )}
        </>
      )}

      {/* Toggle button */}
      <ToggleButton />
    </div>
  );
};

export default WhiteboardToolbar;
