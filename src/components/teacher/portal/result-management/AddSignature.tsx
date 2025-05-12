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

const FormSchema = z.object({
  file: typeof window === "undefined" ? z.any().nullish() : z.instanceof(FileList).nullish(),
});

export type FormType = z.infer<typeof FormSchema>;

const AddSignature = () => {
  const [error, setError] = useState<string[] | null>();
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);

  const form = useForm<FormType>({
    defaultValues: {
      file: null,
    },
    resolver: zodResolver(FormSchema),
    reValidateMode: "onChange",
  });

  function handleFiles(file: File) {
    if (file) {
      setFileInfo({ name: file.name, type: file.type, size: file.size });
    }
  }

  if (error && error.length > 0) {
    return (
      <DialogContent
        showCloseButton={false}
        className={"bg-transparent gap-4 p-0 border-none shadow-none w-full max-w-[700px] max-h-[95vh] overflow-y-auto"}
      >
        <div className="flex justify-end ">
          <DialogCloseX />
        </div>
        <div className="bg-white rounded-lg px-8 py-12">
          <div className="">
            <div className="flex gap-4">
              <div className="">
                <DialogTitle className="font-bold text-lg text-black mb-1 leading-[24.3px]">
                  There are issues with the file
                </DialogTitle>
                <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">
                  Review the file and correct the errors found
                </DialogDescription>
              </div>
            </div>
            <hr className="mt-4 mb-6" />
          </div>
          <div>
            <div className="bg-[#E51A1A26] rounded-[10px] p-4 flex gap-3">
              <div className="">
                <CircleAlert color="#E51A1A" size={20} />
              </div>
              <div className="">
                <ul className="list-disc  list-inside">
                  {error?.map((error, index) => (
                    <li key={index} className="text-base font-medium text-black leading-[21.6px]">
                      {error}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-[10px] mt-6">
            <Button
              onClick={() => {
                // setStudentStep(2);
                setError([]);
                setFileInfo(null);
                // clearStudents();
              }}
              className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
            >
              Add Signature
            </Button>
            <DialogClose
              onClick={() => {
                // setStudentStep(1);
                // clearStudents();
              }}
              className="rounded-[5px] bg-white border border-grey-200 font-medium text-sm text-[#4A40BF] h-auto py-[15.5px] px-4"
            >
              Cancel
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    );
  }

  const tabs = [
    {
      id: "input",
      label: "Input",
      component: <SignatureUpload setFileInfo={setFileInfo} form={form} fileInfo={fileInfo} handleFiles={handleFiles} />,
    },
    {
      id: "upload",
      label: "Upload",
      component: <SignatureUpload setFileInfo={setFileInfo} form={form} fileInfo={fileInfo} handleFiles={handleFiles} />,
    },
  ];
  return (
    <Dialog>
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
