import EditAnnouncement from "@/components/shared/EditAnnouncement";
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
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { DELETE_ANNOUNCEMENT } from "@/hooks/graphql/mutations/announcements";
import { GET_ADMIN_ANNOUNCEMENTS, IAnnouncementItem } from "@/hooks/graphql/queries/admin/useAdminAnnouncements";
import { cn } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { More } from "iconsax-react";
import { Loader } from "lucide-react";
import moment from "moment";
import Image from "next/image";
import React, { PropsWithChildren, useState } from "react";
import Markdown from "react-markdown";
import { toast } from "sonner";
import TurndownService from "turndown";

type Props = IAnnouncementItem & PropsWithChildren;

function generateBadgeColor(badgeColor: string) {
  switch (badgeColor) {
    case "sent":
      return "bg-[#4BB54326] text-success-green";
    case "in queue":
      return "bg-[#F8A60A33] text-warning-yellow";
    case "failed":
      return "bg-[#DB4A3533] text-error-red";
    default:
      return "bg-grey-500 text-white";
  }
}

function DeleteAnnouncement({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [deleteAnnouncement, { loading }] = useMutation(DELETE_ANNOUNCEMENT, {
    onCompleted: (data) => {
      if (data.deleteAnnouncement.status === "success") {
        toast.success(data.deleteAnnouncement.message);
        setOpen(false);
      } else {
        toast.error(data.deleteAnnouncement.message);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    variables: { deleteAnnouncementId: id },
    refetchQueries: [
      {
        query: GET_ADMIN_ANNOUNCEMENTS,
        variables: {
          isPublished: true,
        },
      },
      {
        query: GET_ADMIN_ANNOUNCEMENTS,
        variables: {
          isPublished: false,
        },
      },
    ],
  });

  function submit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    deleteAnnouncement();
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger className="p-2 flex justify-start hover:bg-grey-100 w-full rounded-[5px]">
        <span className="text-base font-medium text-grey-500 tracking-[0%]">Delete</span>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Announcement</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogDescription>Are you sure you want to Duplicate this Announcement?</AlertDialogDescription>
        <Separator />
        {loading ? (
          <Loader className="animate-spin" />
        ) : (
          <AlertDialogFooter className="sm:justify-start">
            <AlertDialogAction
              className="bg-error-red text-sm font-medium text-white tracking-[0%] rounded-[5px]"
              onClick={submit}
            >
              Delete
            </AlertDialogAction>
            <AlertDialogCancel className="bg-transparent border-none text-grey-500 font-medium text-sm tracking-[0%] rounded-[5px]">
              Cancel
            </AlertDialogCancel>
          </AlertDialogFooter>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}

function Menu({ data, setOpen }: { data: IAnnouncementItem; setOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <More size={24} color="#566676" className="rotate-90 cursor-pointer" />
      </PopoverTrigger>
      <PopoverContent className="p-4 sm:w-72 space-y-6 flex items-start flex-col" align="end">
        <Button
          onClick={() => setOpen(true)}
          className="h-auto text-start shadow-none p-2 w-full rounded-[5px] bg-transparent flex justify-start hover:bg-grey-100"
        >
          <p className="text-base text-start font-medium text-grey-500 tracking-[0%]">Edit</p>
        </Button>
        <DeleteAnnouncement id={data.id} />
      </PopoverContent>
    </Popover>
  );
}

const AnnouncementInfo = (data: Props) => {
  const { children, title, content, author, created_at, applicableClasses, isPublished } = data;
  const turndownService = new TurndownService();
  const description = turndownService.turndown(content || "");
  const [open, setOpen] = useState(false);
  return (
    <>
      <Card className="border bg-grey-100 bg-white shadow-sm rounded-[8px] shadow-[#DBE5F066]">
        <CardContent className="p-6">
          <div className="flex gap-3">
            <div className="flex flex-1 gap-3">
              <div className="min-w-[40px]">
                <Image
                  src={author.avatarUrl || "/images/user.png"}
                  alt="logo"
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover object-top"
                />
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-base font-bold text-[#000] leading-[17.6px]">{title}</p>
                  <Badge
                    className={cn(
                      "font-medium text-sm py-1 px-2 tracking-[0%] rounded-[5px]",
                      generateBadgeColor(isPublished ? "sent" : "in queue"),
                    )}
                  >
                    {isPublished ? "Sent" : "In Queue"}
                  </Badge>
                </div>
                <div className="text-black text-base leading-[21.6px]">
                  <Markdown>{description}</Markdown>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="flex items-center gap-2">
                    <Image src="/icons/calendar.svg" alt="calendar" width={16} height={16} className="size-4" />
                    <p className="font-medium text-sm text-grey-400">{moment(created_at).format("D/M/yyyy hh:mm A")}</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Image src="/icons/people.png" alt="calendar" width={16} height={16} className="size-4" />
                    <div className="flex gap-2 items-center">
                      {applicableClasses?.map((cls, i) => (
                        <Badge className="bg-grey-100 rounded-[5px] p-1" key={i}>
                          <span className="font-medium text-[10px] text-grey-500">{cls.className?.split("_").join(" ")}</span>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <Menu data={data} setOpen={setOpen} />
            </div>
          </div>
          {children}
        </CardContent>
      </Card>
      <EditAnnouncement open={open} setOpen={setOpen} data={data} isAdminContext={true} />
    </>
  );
};

export default AnnouncementInfo;
