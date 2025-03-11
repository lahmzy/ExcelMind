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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { DELETE_ANNOUNCEMENT, DUPLICATE_ANNOUNCEMENT } from "@/hooks/graphql/mutations/announcements";
import { GET_ANNOUNCEMENT, IAnnouncementItem } from "@/hooks/graphql/queries/useAnnouncements";
import { useMutation } from "@apollo/client";
import { Clock, More } from "iconsax-react";
import { Loader } from "lucide-react";
import moment from "moment";
import Image from "next/image";
import React, { useState } from "react";
import Markdown from "react-markdown";
import { toast } from "sonner";
import TurndownService from "turndown";

function Duplicate({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [duplicateAnnouncement, { loading }] = useMutation(DUPLICATE_ANNOUNCEMENT, {
    onCompleted: (data) => {
      if (data.duplicateAnnouncement.status === "success") {
        toast.success(data.duplicateAnnouncement.message);
        setOpen(false);
      } else {
        toast.error(data.duplicateAnnouncement.message);
      }
    },
    onError: (error) => {
      console.log(error);
      toast.error(error.message);
    },
    variables: { duplicateAnnouncementId: id },
    refetchQueries: [{ query: GET_ANNOUNCEMENT }],
  });

  function submit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    duplicateAnnouncement();
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger className="p-2 w-full flex justify-start ">
        <span className="text-base font-medium text-grey-500 tracking-[0%]">Duplicate</span>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Duplicate Announcement</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogDescription>Are you sure you want to Duplicate this Announcement?</AlertDialogDescription>
        <Separator />
        {loading ? (
          <Loader className="animate-spin" />
        ) : (
          <AlertDialogFooter className="sm:justify-start">
            <AlertDialogAction
              className="bg-primary-blue-300 text-sm font-medium text-white tracking-[0%] rounded-[5px]"
              onClick={submit}
            >
              Duplicate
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
      console.log(error);
      toast.error(error.message);
    },
    variables: { deleteAnnouncementId: id },
    refetchQueries: [{ query: GET_ANNOUNCEMENT }],
  });

  function submit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    deleteAnnouncement();
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger className="p-2 flex justify-start">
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

function Menu({
  data,
  open,
  setOpen,
}: {
  data: IAnnouncementItem;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <More size={24} color="#566676" className="rotate-90 cursor-pointer" />
      </PopoverTrigger>
      <PopoverContent className="p-4 sm:w-72 space-y-6 flex items-start flex-col" align="end">
        <Button
          onClick={() => setOpen(true)}
          className="h-auto text-start shadow-none p-2 w-full rounded-[5px] bg-transparent flex justify-start hover:bg-transparent"
        >
          <p className="text-base text-start font-medium text-grey-500 tracking-[0%]">Edit</p>
        </Button>
        <Duplicate id={data.id} />
        <DeleteAnnouncement id={data.id} />
      </PopoverContent>
    </Popover>
  );
}

const AnnouncementItem = (Props: IAnnouncementItem) => {
  const [open, setOpen] = useState(false);
  const turndownService = new TurndownService();
  const content = turndownService.turndown(Props.content || "");
  return (
    <>
      <div className="flex gap-4 p-4 border-b-[0.5px] border-grey-300">
        <div className="flex gap-2 flex-1">
          <div className="">
            <Image
              src={Props.author?.avatarUrl || "/images/user.png"}
              alt="profile"
              width={40}
              height={40}
              className="size-10 rounded-full"
            />
          </div>
          <div className="">
            <p className="mb-1 font-medium text-base tracking-[0%] text-[#000] capitalize">{Props.author.fullName || ""}</p>
            <p className="mb-2 text-sm font-medium text-grey-400 tracking-[0%]">
              {Props.author?.classTeacherFor?.className ? "Class Teacher" : "Teacher"}
            </p>
            {Props.isReoccuring && (
              <Badge className="h-auto mb-2 flex items-center justify-center w-fit gap-1 hover:bg-primary-blue-100 bg-primary-blue-100 text-primary-blue-300 px-2 py-1 rounded text-xs font-medium tracking-[0%]">
                <Clock size={16} color="#094989" />
                <span>Repeat on : {`${Props.repeatsAt?.date || ""} ${Props.repeatsAt?.time || ""}`}</span>
              </Badge>
            )}
            <div className="text-black text-base tracking-[0%]">
              <Markdown>{content}</Markdown>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-4">
          <p className="text-xs capitalize font-medium text-grey-500 tracking-[0%]">{moment(Props.created_at).fromNow()}</p>
          <Menu data={Props} open={open} setOpen={setOpen} />
        </div>
      </div>
      <EditAnnouncement open={open} setOpen={setOpen} data={Props} />
    </>
  );
};

export default AnnouncementItem;
