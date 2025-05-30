import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Check, ExternalLink, FileText, Trash, Trash2 } from "lucide-react";
import Link from "next/link";

interface Video {
  id: string;
  title: string;
  url: string;
  type: "link" | "video" | "article";
}

interface TabContentProps {
  data: Video[];
  selectedVideos: Set<string>;
  isSelectionMode: boolean;
  onTrashClick: (id: string) => void;
  onCheckboxChange: (id: string, checked: boolean) => void;
  onSelectAll: () => void;
  onDeleteSelected: () => void;
  onCancel: () => void;
  contentType: "links" | "videos" | "articles";
}

export const LinksTabContent: React.FC<TabContentProps> = ({
  data,
  selectedVideos,
  isSelectionMode,
  onTrashClick,
  onCheckboxChange,
  onSelectAll,
  onDeleteSelected,
  onCancel,
}) => {
  const selectedCount = selectedVideos.size;

  return (
    <>
      {isSelectionMode && (
        <div className="bg-primary-blue-300 min-h-[59px] text-white p-2 rounded-md flex justify-between items-center mb-4">
          <span>{selectedCount} Selected</span>
          <div className="flex space-x-3">
            <button onClick={onSelectAll} className="p-1 rounded border">
              <Check size={18} />
            </button>
            <button onClick={onDeleteSelected} className="p-1 rounded border">
              <Trash size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-4 border border-gray-200 shadow rounded-[24px]">
            {isSelectionMode && (
              <Checkbox
                checked={selectedVideos.has(item.id)}
                onCheckedChange={(checked) => onCheckboxChange(item.id, checked as boolean)}
                className="flex-shrink-0"
              />
            )}

            <div className="bg-[#FBE4BB] text-[#F29E0D] px-2 py-1 rounded-[8px] text-sm font-medium flex-shrink-0">Link 1</div>
            <div className="flex-1 text-blue-600 font-medium">{item.title}</div>

            <div className="flex items-center gap-2">
              <Link  href={item.url} target="_blank" className="text-blue-600 hover:bg-blue-50 p-2">
                <ExternalLink className="w-4 h-4" />
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onTrashClick(item.id)}
                className="text-gray-600 hover:bg-gray-100 p-2"
              >
                <Trash2 className="w-4 h-4" color="#107FEF" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {data.length === 0 && (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <p className="text-lg">No links available</p>
        </div>
      )}
    </>
  );
};
