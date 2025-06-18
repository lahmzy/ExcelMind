"use client";

import { Button } from "@/components/ui/button";
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import Image from "next/image";
import DialogCloseButton from "./DialogCloseButton";
import DialogCloseX from "./DialogCloseX";
import { useRouter } from "next/navigation";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const StepOne = ({ cards, title }: { cards: any[]; title: string }) => {
  const { setSelector, setStudentStep } = useAdminCreateUserStore();
  const router = useRouter()

 

  const handleManualClick = () => {
    // setSelector("manual");
     router.push("/admin/hr-administration/staff-record/manual-staff-data");
    // setStudentStep(2);
  };
  return (
    <DialogContent showCloseButton={false} className={"bg-transparent gap-4 p-0 border-none shadow-none min-w-[700px]"}>
      <div className="flex justify-end ">
        <DialogCloseX />
      </div>
      <div className="bg-white rounded-lg px-8 py-12">
        <div className="">
          <DialogTitle className="font-bold text-lg text-black mb-1">{title}</DialogTitle>
          <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">
            Onboard manually or do a bulk upload
          </DialogDescription>
        </div>
        <>
          <hr className="mt-4 mb-6" />
          <div className="mb-6">
            <div className="flex gap-8 items-stretch">
              <div className="flex-1 flex flex-col">
                <Image src={cards[0].icon} alt="document icon" width={32} height={32} className="size-8 mb-4" />
                <h2 className="mb-3 text-lg font-bold text-black">{cards[0].title}</h2>
                <p className="text-base text-grey-500 leading-[21.6px] mb-8">{cards[0].description}</p>
                <Button
                  onClick={() => handleManualClick()}
                  className="mt-auto w-full bg-button rounded-[5px] h-auto py-[10px] text-sm font-medium text-white"
                >
                  {cards[0].buttonText}
                </Button>
              </div>

              <div className="">
                <div className="w-[1px] h-full bg-grey-200" />
              </div>
              <div className="flex-1 flex flex-col">
                <Image src={cards[1].icon} alt="document icon" width={32} height={32} className="size-8 mb-4" />
                <h2 className="mb-3 text-lg font-bold text-black">{cards[1].title}</h2>
                <div className="mb-8">
                  <p className="text-base text-grey-500 leading-[21.6px] mb-8">{cards[1].description}</p>
                  {cards[1].description2 && <p className="text-base text-grey-500 leading-[21.6px]">{cards[1].description2}</p>}
                </div>
                <Button
                  onClick={() => {
                    setSelector("upload");
                    setStudentStep(2);
                  }}
                  className="w-full bg-button rounded-[5px] h-auto py-[10px] text-sm font-medium text-white"
                >
                  {cards[1].buttonText}
                </Button>
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <DialogCloseButton />
          </div>
        </>
      </div>
    </DialogContent>
  );
};

export default StepOne;
