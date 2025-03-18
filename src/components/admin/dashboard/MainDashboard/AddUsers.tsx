import Modal from "@/components/modal/Modal";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { People } from "iconsax-react";
import Image from "next/image";
import StudentUploadModal from "../AddUsers/StudentUploadModal";
import TeacherUploadModal from "../AddUsers/TeacherUploadModal";

const AddUsers = () => {
  const data = [
    {
      id: 3,
      title: "Add Teachers",
      description: "Add new teachers",
      buttonText: "Add Teachers",
      icon: "/icons/add_teachers.svg",
    },
    {
      id: 2,
      title: "Add Students",
      description: "Add new students",
      buttonText: "Add Students",
      icon: "/icons/add_students.svg",
    },
  ];
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-custom-blue h-auto shadow-sm py-[15px] px-4 rounded-[5px] shadow-[#DBE5F0]">
          <People color="#FFF" size={20} />
          Add a new user
        </Button>
      </DialogTrigger>
      <Modal contentProps={{ className: "lg:w-full max-w-[700px]" }} cardClassName="p-12">
        <div className="">
          <DialogTitle className="font-bold text-lg text-black mb-1">Add New User</DialogTitle>
        </div>
        <hr className="mt-4 mb-8" />
        <div className="">
          <div className="flex gap-8 items-stretch">
            <div className="rounded-lg bg-white py-6 flex flex-col gap-2 flex-1 ">
              <Image src={data[0].icon} alt="Students Icon" className="h-16 w-16 mb-4" width={16} height={16} />
              <p className=" text-black font-bold text-g mb-4">{data[0].description}</p>
              <TeacherUploadModal>
                <button className="rounded-md flex-center h-11 w-full bg-[#094989] text-sm font-medium text-white hover:bg-blue-700 disabled:bg-[#EDECFE] disabled:border-[0.5px] disabled:border-primary-blue-300 disabled:text-primary-blue-300/5 disabled:opacity-20">
                  {data[0].buttonText}
                </button>
              </TeacherUploadModal>
            </div>
            <div className="">
              <div className="w-[1px] h-full bg-grey-200" />
            </div>
            <div className="rounded-lg bg-white py-6 flex flex-col gap-2 flex-1">
              <Image src={data[1].icon} alt="Teachers Icon" className="h-16 w-16 mb-4" width={16} height={16} />

              <p className=" text-black font-bold text-g mb-4">{data[1].description}</p>
              <StudentUploadModal>
                <button className="rounded-md flex-center h-11 w-full bg-[#094989] text-sm font-medium text-white hover:bg-blue-700 disabled:bg-[#EDECFE] disabled:border-[0.5px] disabled:border-primary-blue-300 disabled:text-primary-blue-300 disabled:opacity-20">
                  {data[1].buttonText}
                </button>
              </StudentUploadModal>
            </div>
          </div>
        </div>
      </Modal>
    </Dialog>
  );
};

export default AddUsers;
