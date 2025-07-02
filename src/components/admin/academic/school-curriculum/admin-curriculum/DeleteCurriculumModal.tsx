import { Button } from "@/components/ui/button";
import { FC } from "react";

interface DeleteCurriculumModalProps {
  isPending: boolean;
  handleDelete: (id: string) => void;
  handleOpenModal:(state:boolean) => void
  id:string
}

const DeleteCurriculumModal: FC<DeleteCurriculumModalProps> = ({ handleDelete, isPending, id, handleOpenModal }) => {
  return (
    <div>
      <main className="flex flex-col gap-4 px-8 py-4">
        <h3 className="text-2xl font-medium  text-[#1A1A1A]">Are You Sure You Want to Delete This Curriculum</h3>
        <p className="text-lg font-normal text-[#1A1A1A]">
          This action will permanently remove the selected curriculum. ⚠️ This cannot be undone. Are you sure you want to
          continue?
        </p>
      </main>
      <footer className="border-t border-t-grey-200">
        <div className="px-8 p-4 flex gap-2 items-center">
          <Button onClick={() => handleDelete(id)} className="bg-error-red px-4 h-[39px] rounded-[5px] text-background font-medium">{isPending ? "deleting..." : "Delete"}</Button>
          <Button onClick={() => handleOpenModal(false)} className="bg-background px-4 h-[39px] rounded-[5px] hover:bg-transparent text-gray-500 font-medium">Cancel</Button>
        </div>
      </footer>
    </div>
  );
};

export default DeleteCurriculumModal;
