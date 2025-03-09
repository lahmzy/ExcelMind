import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Events } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { cn } from "@/lib/utils";
import { More } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import EditEvent from "./EditEvent";

interface Props extends Events {
  isOngoing?: boolean;
  isPast?: boolean;
}
const EventCard = ({
  isOngoing,
  isPast,
  classLevels,
  date,
  description,
  endTime,
  location,
  startTime,
  title,
  eventBannerUrl,
}: Props) => {
  return (
    <Card className={cn("w-full border border-grey-100 max-w-[826px] rounded-lg", isOngoing && "border border-primary-teal-300")}>
      <CardHeader className="flex flex-row justify-between pt-4 gap-4 pb-2">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "w-[50px] uppercase rounded-[5px] text-xs leading-[16.3px] px-3 py-2 text-white bg-primary-teal-300 text-center",
              isPast && "bg-grey-300 text-grey-400",
            )}
          >
            {moment(date).format("MMM D")}
          </div>
          <div className="space-y-[6px]">
            {isOngoing && (
              <div className="flex items-center gap-[6px]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    opacity="0.2"
                    d="M5.98486 11C8.74629 11 10.9849 8.76142 10.9849 6C10.9849 3.23858 8.74629 1 5.98486 1C3.22344 1 0.984863 3.23858 0.984863 6C0.984863 8.76142 3.22344 11 5.98486 11Z"
                    fill="#24B7C9"
                  />
                  <path
                    d="M5.99977 8.11281C7.16785 8.11281 8.11477 7.16589 8.11477 5.99781C8.11477 4.82973 7.16785 3.88281 5.99977 3.88281C4.83168 3.88281 3.88477 4.82973 3.88477 5.99781C3.88477 7.16589 4.83168 8.11281 5.99977 8.11281Z"
                    fill="#24B7C9"
                  />
                </svg>
                <span className="font-medium text-xs text-black">Today</span>
              </div>
            )}
            <p className="font-medium text-base text-black">{title ?? ""}</p>
            <p className="font-medium text-xs text-grey-500">{`${startTime} - ${endTime}`}</p>
          </div>
        </div>
        <div className="ml-auto">
          <MorePopover
            data={{
              classLevels,
              date,
              description,
              endTime,
              location,
              startTime,
              eventBannerUrl,
              title,
            }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-2 pb-4">
        <p className="text-sm text-black leading-[18.9px]">{description ?? ""}</p>
        <div className="flex gap-2 items-center">
          <Image src="/icons/location.png" alt="location pin" width={16} height={16} className="size-4" />
          <span className="text-xs font-medium text-grey-500 leading-[16.2px]">{location || "UNKNOWN"}</span>
        </div>
        <div className="flex gap-2 items-center">
          <Image src="/icons/people-teal.png" alt="location pin" width={16} height={16} className="size-4" />
          <div className="flex gap-2">
            {classLevels?.map((item) => (
              <Badge key={item.className} className="bg-grey-100 rounded-[5px] p-1 px-2 hover:bg-grey-100">
                <span className="font-medium text-[10px] text-grey-500">{item.className}</span>
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

function MorePopover({ data }: { data: Events }) {
  return (
    <Dialog>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <More className="rotate-90" color="#566676" size={20} />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="sm:w-[300px] space-y-4 ">
          <EditEvent data={data} />
          <DropdownMenuItem>Duplicate</DropdownMenuItem>
          <DropdownMenuItem>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Dialog>
  );
}

export default EventCard;
