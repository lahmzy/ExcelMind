import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExportSquare, Trash } from "iconsax-react";
import { Search } from "lucide-react";
import { sortBy } from "../classData";

const StudentsTabTop = ({ onExport }: { onExport: () => void }) => {
  return (
    <div className="flex justify-between items-center my-4">
      <div className="flex gap-4 items-center">
        <div className="flex items-center w-full max-w-sm border border-gray-200 rounded-sm px-4 py-3">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            placeholder="oluwole adewale"
            className="ml-2 w-full bg-transparent text-gray-600 placeholder:text-lg placeholder-gray-400 focus:outline-none"
          />
        </div>

        <Select>
          <SelectTrigger className="w-[180px] px-3 py-6 background min-h-10 text-em-black font-medium text-xs">
            <SelectValue className="text-em-black font-medium text-xs h" placeholder="sort By:" />
          </SelectTrigger>
          <SelectContent className=" ">
            {sortBy.map((item, index) => (
              <SelectItem className="text-em-black font-medium text-xs" key={index} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-2">
        <Button className="h-[39px] inline-flex gap-2 rounded-sm px-2 border border-grey-300 bg-background text-xs text-em-black font-medium">
          <Trash size={16} color="#8999A9" />
          <span>Remove</span>
        </Button>
        <Button
          onClick={onExport}
          className="h-[39px] inline-flex gap-2 rounded-sm px-2 border border-grey-300 bg-background text-xs text-em-black font-medium"
        >
          <ExportSquare size={16} color="#8999A9" />
          <span>Export</span>
        </Button>
      </div>
    </div>
  );
};

export default StudentsTabTop;
