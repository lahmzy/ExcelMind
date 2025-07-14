import React,{FC} from "react";
import { Button } from "@/components/ui/button";

interface DeleteConversationProps {
    block? : boolean
    handleClose:() =>void
}

const DeleteConversation:FC<DeleteConversationProps> = ({block,handleClose}) => {
  return (
    <div className="rounded-lg">
      <div className="flex flex-col gap-4 py-4 px-8  border-b-grey-300 border-b-[0.5px] ">
        <h2 className="text-[#1A1A1A] font-medium text-2xl">{block ? "Block Annete Black" : "Delete Conversation"}</h2>
        <p className="text-[#1A1A1A] max-w-[498px] text-lg font-normal">{block ? "Blocking prevents specific users from messaging you. Any notifications about those users will be permanently deleted.  Visit FAQ" : "Are you sure to want to permanently delete this conversation? Note that any files that you've sent in this thread will be permanently deleted."}</p>
      </div>
      <div className="py-4 px-8 flex gap-4 rounded-b-lg">
        <Button className="h-[39px] px-4 min-w-[73px] text-background font-medium text-sm rounded-[5px] bg-error-red">{block ? "Block User" : "Delete"}</Button>
        <Button onClick={handleClose} className="h-[39px] px-4 min-w-[73px] text-grey-500 font-medium text-sm rounded-[5px] hover:text-background bg-background">Cancel</Button>
      </div>
    </div>
  );
};

export default DeleteConversation;
