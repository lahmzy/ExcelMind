import { Separator } from "@/components/ui/separator";
import { IAnnouncementItem } from "@/hooks/graphql/queries/student/useAnnouncements";
import moment from "moment";
import React from "react";

function Notification() {
  return (
    <div className="py-2 px-4 space-y-2 hover:bg-primary-blue-100 rounded-[8px] transition-all duration-300 w-full ">
      <p className="font-medium text-sm text-black tracking-[0%]">
        A new Math assignment titled &lsquo;Algebra Practice&rsquo; has been posted. Check it out before the due date!
      </p>
      <div className="flex items-center gap-4">
        <p className="text-xs text-grey-500 tracking-[0%]">{moment().fromNow()}</p>
        <div className="size-2 rounded-full bg-accent-orange-200"></div>
      </div>
    </div>
  );
}

interface Props {
  category: string;
  items: IAnnouncementItem[];
}
const Group = ({ category, items }: Props) => {
  return (
    <div>
      <div className="flex gap-2 items-center mb-3">
        <p className="text-xs tracking-[0%] text-grey-500 capitalize">{category}</p>
        <div className="flex-1 h-[1px] w-full bg-[#CDDBEA]"></div>
      </div>
      <div className=" space-y-4">
        {items.map((item, i) => (
          <Notification key={i} />
        ))}
      </div>
    </div>
  );
};

export default Group;
