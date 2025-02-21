import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { VolumeHigh } from "iconsax-react";
import React from "react";

const CreateAnnouncement = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
          <VolumeHigh color="#FFF" size={20} />
          Create New Announcement
        </Button>
      </DialogTrigger>
      <DialogContent className="px-0">
        <DialogHeader className="py-4 px-8">
          <DialogTitle className="text-[#1A1A1A] font-medium text-2">Create An Announcement</DialogTitle>
        </DialogHeader>
        <Separator />
        <div></div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateAnnouncement;
