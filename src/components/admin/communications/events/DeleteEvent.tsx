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
import { Separator } from "@/components/ui/separator";
import { DELETE_EVENT } from "@/hooks/graphql/mutations/events";
import { GET_SCHOOL_EVENTS } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { useMutation } from "@apollo/client";
import { Loader } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

function DeleteEvent({ id, children }: { id: string; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [deleteEvent, { loading }] = useMutation(DELETE_EVENT, {
    onCompleted: (data) => {
      if (data.deleteEvent.status === "success") {
        toast.success(data.deleteEvent.message);
        setOpen(false);
      } else {
        toast.error(data.deleteEvent.message);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    variables: { deleteEventId: id },
    refetchQueries: [
      {
        query: GET_SCHOOL_EVENTS,
        variables: {
          filters: {},
          sort: {
            field: "date",
            order: "ASC",
          },
        },
      },
    ],
  });

  function submit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    deleteEvent();
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger className="w-full rounded-[5px]">
        {children ? (
          children
        ) : (
          <div className="flex justify-start w-full hover:bg-grey-100">
            <span className="p-2 text-base font-medium text-grey-500 tracking-[0%]">Delete</span>
          </div>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogDescription>Are you sure you want to delete this event?</AlertDialogDescription>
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

export default DeleteEvent;
