import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Events } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { More } from "iconsax-react";
import React from "react";
import DeleteEvent from "./DeleteEvent";

interface Props {
  data: Events;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

function EventItemOptions({ data, setOpen }: Props) {
  return (
    // <Dialog>
    <Popover>
      <PopoverTrigger>
        <More className="rotate-90" color="#566676" size={20} />
      </PopoverTrigger>
      <PopoverContent className="sm:w-[300px] space-y-4">
        <Button
          onClick={() => setOpen(true)}
          className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-grey-500"
        >
          Edit
        </Button>
        <DeleteEvent id={data?.id} />
      </PopoverContent>
    </Popover>
  );
}

export default EventItemOptions;
