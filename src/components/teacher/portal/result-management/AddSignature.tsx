import DialogCloseX from "@/components/admin/dashboard/AddUsers/DialogCloseX";
import Modal from "@/components/modal/Modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, PenAdd } from "iconsax-react";
import { CircleAlert } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import SignatureUpload from "./SignatureUpload";
import SignatureInput from "./SignatureInput";


const AddSignature = () => {

  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  const tabs = [
    {
      id: "input",
      label: "Input",
      component: <SignatureInput handleClose={handleClose} />,
    },
    {
      id: "upload",
      label: "Upload",
      component: <SignatureUpload handleClose={handleClose} />,
    },
  ];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="text-primary-blue-200 flex gap-1 items-center justify-end min-w-[50px]">
        <Badge className="flex cursor-pointer items-center hover:bg-accent gap-1 self-end bg-[#F2F5F8] rounded-[5px] px-4 py-[10px]">
          <PenAdd color="#094989" size={16} />
          <span className="text-primary-blue-300 font-medium">Add a Signature Btn</span>
        </Badge>
      </DialogTrigger>
      <DialogTitle>{""}</DialogTitle>
      <Modal
        contentProps={{
          className: "w-full lg:max-w-[1111px]",
        }}
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold">Signature</h1>
        </div>
        <div className="mt-4">
          <Tabs defaultValue="input" className="w-full">
            <TabsList className="border-b w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none py-3 my-0
                        data-[state=active]:text-blue-600 rounded-none px-4  
                        data-[state=active]:bg-transparent hover:text-blue-600 transition-colors"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="">
                <div className="">{tab.component}</div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </Modal>
    </Dialog>
  );
};

export default AddSignature;
