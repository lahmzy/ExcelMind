import { Button } from "@/components/ui/button";
import { Add, Calendar2, VolumeHigh } from "iconsax-react";
import React from "react";

const Header = () => {
  return (
    <div className="flex flex-wrap gap-6 justify-between items-center">
      <div className="">
        <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">School Events</h1>
      </div>
      <div className="flex gap-4">
        <Button className="bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
          <Add color="#FFF" size={20} />
          Add Events
        </Button>
      </div>
    </div>
  );
};

export default Header;
