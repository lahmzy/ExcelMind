import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VolumeHigh } from "iconsax-react";
import CreateAnnouncement from "../../../shared/CreateAnnouncement";

const AnnouncementHeader = () => {
  return (
    <div className="flex justify-between gap-3 mb-6 ">
      <p className="text-2xl tracking-[0%] text-black py-[9.5px] pl-3 font-bold">Announcement</p>
      <div className="flex items-center gap-4">
        <Select>
          <SelectTrigger className="px-4 py-[10px] text-sm font-medium text-custom-blue border-[0.5px] border-custom-blue h-auto bg-transparent">
            <SelectValue placeholder="Class" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="2025/2026 Term 1">2025/2026 Term 1</SelectItem>
              <SelectItem value="2025/2026 Term 2">2025/2026 Term 2</SelectItem>
              <SelectItem value="2026/2027 Term 1">2026/2027 Term 1</SelectItem>
              <SelectItem value="2026/2027 Term 2">2026/2027 Term 2</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <CreateAnnouncement>
          <div className="flex items-center gap-2 bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
            <VolumeHigh color="#FFF" size={20} />
            Create New Announcement
          </div>
        </CreateAnnouncement>
      </div>
    </div>
  );
};

export default AnnouncementHeader;
