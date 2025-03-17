import CreateEvent from "@/components/admin/communications/events/CreateEvent";
import { Button } from "@/components/ui/button";
import { Add } from "iconsax-react";

const Header = () => {
  return (
    <div className="flex flex-wrap gap-6 justify-between items-center">
      <div className="">
        <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">School Events</h1>
      </div>
      <div className="flex gap-4">
        <CreateEvent>
          <Button className="font-medium text-base text-white bg-primary-blue-300 rounded-[5px] py-[14px] px-4">
            <Add size={20} color="#FFF" /><span>Add Events</span>
          </Button>
        </CreateEvent>
      </div>
    </div>
  );
};

export default Header;
