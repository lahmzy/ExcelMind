import { cn } from "@/lib/utils";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { ChevronDown, ChevronUp, Circle, Eraser, Hand, ImageIcon, Pencil, Redo, Square, Trash2, Type, Undo } from "lucide-react";
import { useEffect, useState } from "react";
interface WhiteboardToolbarProps {
  isVertical?: boolean;
}

type ToolType = "selector" | "pencil" | "eraser" | "rectangle" | "ellipse" | "text" | "image";

const WhiteboardToolbar = ({ isVertical = false }: WhiteboardToolbarProps) => {
  const [activeTool, setActiveTool] = useState<ToolType>("pencil");
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [strokeColor, setStrokeColor] = useState([0, 0, 0]);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const { whiteboardRoom: room } = useLiveClassStore();

  // Apply tool settings to the whiteboard SDK
  const applyToolSettings = (tool: ToolType, color: number[] = strokeColor, width: number = strokeWidth) => {
    if (!room) return;

    const baseSettings = {
      strokeColor: color,
      strokeWidth: width,
    };

    switch (tool) {
      case "selector":
        room.setMemberState({
          currentApplianceName: "selector",
        });
        break;

      case "pencil":
        room.setMemberState({
          currentApplianceName: "pencil",
          ...baseSettings,
        });
        break;

      case "eraser":
        room.setMemberState({
          currentApplianceName: "eraser",
          strokeWidth: width, // Eraser can have different sizes
        });
        break;

      case "rectangle":
        room.setMemberState({
          currentApplianceName: "rectangle",
          ...baseSettings,
          // Some SDKs use different properties for shapes
          shapeType: "rectangle",
        });
        break;

      case "ellipse":
        room.setMemberState({
          currentApplianceName: "ellipse",
          ...baseSettings,
          shapeType: "ellipse",
        });
        break;

      case "text":
        room.setMemberState({
          currentApplianceName: "text",
          textColor: color, // Text might use textColor instead of strokeColor
          fontSize: Math.max(12, width * 2), // Scale font size with stroke width
        });
        break;

      default:
        break;
    }
  };

  console.log({ strokeColor });
  // Update tool settings when any parameter changes
  useEffect(() => {
    applyToolSettings(activeTool, strokeColor, strokeWidth);
  }, [room, activeTool, strokeColor, strokeWidth]);

  // Handle tool selection
  const handleToolSelect = (tool: ToolType) => {
    setActiveTool(tool);

    // Special handling for image tool
    if (tool === "image") {
      handleImageUpload();
      // Keep the previous tool active after image upload
      return;
    }

    // Apply settings immediately
    applyToolSettings(tool, strokeColor, strokeWidth);
  };

  // Handle color change
  const handleColorChange = (color: number[]) => {
    setStrokeColor(color);
    // Immediately apply the new color to the current tool
    applyToolSettings(activeTool, color, strokeWidth);
  };

  // Handle stroke width change
  const handleStrokeWidthChange = (width: number) => {
    setStrokeWidth(width);
    // Immediately apply the new width to the current tool
    applyToolSettings(activeTool, strokeColor, width);
  };

  // Handle image upload
  const handleImageUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file && room) {
        try {
          const reader = new FileReader();
          reader.onload = async (event) => {
            const base64 = event.target?.result as string;

            try {
              const { width, height } = await getImageSize(base64);

              // Try different methods based on SDK version
              if (room.insertImage) {
                room.insertImage({
                  src: base64,
                  width: Math.min(width, 400), // Limit max width
                  height: Math.min(height, 400), // Limit max height
                });
              } else if (room.insertImageElement) {
                room.insertImageElement(base64);
              } else if (room.completeImageUpload) {
                // Some SDKs require a different approach
                room.completeImageUpload(base64, { width, height });
              }
            } catch (error) {
              console.error("Failed to insert image:", error);
            }
          };
          reader.readAsDataURL(file);
        } catch (error) {
          console.error("Failed to process image:", error);
        }
      }
    };
    input.click();
  };

  // Helper function to get image dimensions
  const getImageSize = (src: string): Promise<{ width: number; height: number }> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.width, height: img.height });
      };
      img.onerror = reject;
      img.src = src;
    });
  };

  // Handle undo
  const handleUndo = () => {
    if (room?.undo) {
      room.undo();
    }
  };

  // Handle redo
  const handleRedo = () => {
    if (room?.redo) {
      room.redo();
    }
  };

  // Handle clear all
  const handleClearAll = () => {
    if (room?.cleanCurrentScene) {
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
    isActive = false,
  }: {
    tool: ToolType | "undo" | "redo" | "clear";
    icon: any;
    onClick?: () => void;
    isActive?: boolean;
  }) => (
    <button
      className={cn(
        "p-2 rounded-md transition-colors border",
        isActive || activeTool === tool
          ? "bg-blue-100 text-blue-600 border-blue-300"
          : "hover:bg-gray-100 text-gray-700 border-gray-200",
      )}
      onClick={onClick}
      title={tool.charAt(0).toUpperCase() + tool.slice(1)}
    >
      <Icon size={20} />
    </button>
  );

  // Color picker component
  const ColorPicker = () => {
    const colors = [
      [0, 0, 0], // Black
      [255, 0, 0], // Red
      [0, 255, 0], // Green
      [0, 0, 255], // Blue
      [255, 255, 0], // Yellow
      [255, 0, 255], // Magenta
      [0, 255, 255], // Cyan
      [255, 165, 0], // Orange
      [128, 0, 128], // Purple
      [255, 192, 203], // Pink
    ];

    function colorTransformer(color: number[]) {
      return `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
    }
    return (
      <div className={cn("flex gap-1 p-2", isVertical ? "flex-col items-center" : "flex-wrap max-w-[120px]")}>
        {colors.map((color, i) => (
          <button
            key={i}
            className={cn(
              "w-6 h-6 rounded-full border-2 transition-all",
              strokeColor === color ? "ring-2 ring-blue-500 border-white" : "border-gray-300 hover:border-gray-400",
            )}
            style={{ backgroundColor: colorTransformer(color) }}
            onClick={() => handleColorChange(color)}
            title={`Color: ${color}`}
          />
        ))}
      </div>
    );
  };

  // Stroke width picker
  const StrokeWidthPicker = () => (
    <div className={cn("flex items-center gap-2 p-2", isVertical ? "flex-col" : "flex-row")}>
      <input
        type="range"
        min="1"
        max="20"
        value={strokeWidth}
        onChange={(e) => handleStrokeWidthChange(Number(e.target.value))}
        className={cn("accent-blue-500", isVertical ? "w-16" : "w-20")}
        title={`Stroke width: ${strokeWidth}px`}
      />
      <span className="text-xs text-gray-600 min-w-[30px]">{strokeWidth}px</span>
    </div>
  );

  // Toggle button
  const ToggleButton = () => (
    <button
      className="p-2 rounded-md hover:bg-gray-100 text-gray-700 border border-gray-200"
      onClick={() => setIsCollapsed(!isCollapsed)}
      title={isCollapsed ? "Expand toolbar" : "Collapse toolbar"}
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
    <div
      className={cn(
        "bg-white rounded-lg shadow-lg border border-gray-200",
        isVertical ? "flex flex-col items-center p-2 gap-2" : "p-3",
      )}
    >
      {!isCollapsed && (
        <>
          {/* Main tools */}
          <div className={cn("flex gap-1", isVertical ? "flex-col" : "flex-row flex-wrap")}>
            <ToolbarButton tool="selector" icon={Hand} onClick={() => handleToolSelect("selector")} />
            <ToolbarButton tool="pencil" icon={Pencil} onClick={() => handleToolSelect("pencil")} />
            <ToolbarButton tool="eraser" icon={Eraser} onClick={() => handleToolSelect("eraser")} />
            <ToolbarButton tool="rectangle" icon={Square} onClick={() => handleToolSelect("rectangle")} />
            <ToolbarButton tool="ellipse" icon={Circle} onClick={() => handleToolSelect("ellipse")} />
            <ToolbarButton tool="text" icon={Type} onClick={() => handleToolSelect("text")} />
            <ToolbarButton tool="image" icon={ImageIcon} onClick={handleImageUpload} />
          </div>

          {/* Separator */}
          <div className={cn("bg-gray-200", isVertical ? "w-full h-px" : "h-px w-full")} />

          {/* Action tools */}
          <div className={cn("flex gap-1", isVertical ? "flex-col" : "flex-row")}>
            <ToolbarButton tool="undo" icon={Undo} onClick={handleUndo} />
            <ToolbarButton tool="redo" icon={Redo} onClick={handleRedo} />
            <ToolbarButton tool="clear" icon={Trash2} onClick={handleClearAll} />
          </div>

          {/* Color and stroke controls */}
          {activeTool !== "selector" && (
            <>
              <div className={cn("bg-gray-200", isVertical ? "w-full h-px" : "h-px w-full")} />

              <div className={cn(isVertical ? "flex flex-col gap-2" : "flex items-center gap-4")}>
                {/* Color picker - show for all tools except selector */}
                <div>
                  <div className="text-xs text-gray-600 mb-1 text-center">Color</div>
                  <ColorPicker />
                </div>

                {/* Stroke width - show for drawing tools */}
                {activeTool !== "text" && (
                  <div>
                    <div className="text-xs text-gray-600 mb-1 text-center">{activeTool === "eraser" ? "Size" : "Width"}</div>
                    <StrokeWidthPicker />
                  </div>
                )}
              </div>
            </>
          )}
        </>
      )}

      {/* Toggle button */}
      <div className={cn(isVertical ? "mt-2" : "mt-3", "flex justify-center")}>
        <ToggleButton />
      </div>
    </div>
  );
};
export default WhiteboardToolbar;
