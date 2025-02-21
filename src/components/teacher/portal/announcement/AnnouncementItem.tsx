import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Clock, More } from "iconsax-react";
import moment from "moment";
import Image from "next/image";

function Duplicate() {
  return (
    <AlertDialog>
      <AlertDialogTrigger className="p-2 ">
        <span className="text-base font-medium text-grey-500 tracking-[0%]">Duplicate</span>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Duplicate Announcement</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogDescription>Are you sure you want to Duplicate this Announcement?</AlertDialogDescription>
        <Separator />
        <AlertDialogFooter className="sm:justify-start">
          <AlertDialogAction className="bg-primary-blue-300 text-sm font-medium text-white tracking-[0%] rounded-[5px]">
            Duplicate
          </AlertDialogAction>
          <AlertDialogCancel className="bg-transparent border-none text-grey-500 font-medium text-sm tracking-[0%] rounded-[5px]">
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
function DeleteAnnouncement() {
  return (
    <AlertDialog>
      <AlertDialogTrigger className="p-2 ">
        <span className="text-base font-medium text-grey-500 tracking-[0%]">Delete</span>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Announcement</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogDescription>Are you sure you want to Duplicate this Announcement?</AlertDialogDescription>
        <Separator />
        <AlertDialogFooter className="sm:justify-start">
          <AlertDialogAction className="bg-primary-blue-300 text-sm font-medium text-white tracking-[0%] rounded-[5px]">
            Duplicate
          </AlertDialogAction>
          <AlertDialogCancel className="bg-transparent border-none text-grey-500 font-medium text-sm tracking-[0%] rounded-[5px]">
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function Menu() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <More size={24} color="#566676" className="rotate-90 cursor-pointer" />
      </PopoverTrigger>
      <PopoverContent className="p-4 sm:w-72 space-y-6 flex items-start flex-col" align="end">
        <p className="p-2 text-base font-medium text-grey-500 tracking-[0%]">Edit</p>
        <Duplicate />
        <DeleteAnnouncement />
      </PopoverContent>
    </Popover>
  );
}

const AnnouncementItem = () => {
  return (
    <div className="flex gap-4 p-4 border-b-[0.5px] border-grey-300">
      <div className="flex gap-2 flex-1">
        <div className="">
          <Image src="/images/user.png" alt="profile" width={40} height={40} className="size-10 rounded-full" />
        </div>
        <div className="">
          <p className="mb-1 font-medium text-base tracking-[0%] text-[#000]">Jim Stephen</p>
          <p className="mb-2 text-sm font-medium text-grey-400 tracking-[0%]">Class Teacher</p>
          <Badge className="h-auto mb-2 flex items-center justify-center w-fit gap-1 hover:bg-primary-blue-100 bg-primary-blue-100 text-primary-blue-300 px-2 py-1 rounded text-xs font-medium tracking-[0%]">
            <Clock size={16} color="#094989" />
            <span>Repeat on : 01/05/2025 9:00PM</span>
          </Badge>
          <p className="text-black text-base tracking-[0%]">Submit all your necessary details for verification before tomorrow</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-4">
        <p className="text-xs capitalize font-medium text-grey-500 tracking-[0%]">{moment().fromNow()}</p>
        <Menu />
      </div>
    </div>
  );
};

export default AnnouncementItem;
