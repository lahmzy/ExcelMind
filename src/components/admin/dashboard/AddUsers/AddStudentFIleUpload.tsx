import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as XLSX from "xlsx";
import { z } from "zod";
import StepControl from "./StepControl";
import UserFileUpload from "./UserFileUpload";

const FormSchema = z.object({
  file: typeof window === "undefined" ? z.any().nullish() : z.instanceof(FileList).nullish(),
});

export type FormType = z.infer<typeof FormSchema>;

const AddStudentFIleUpload = () => {
  const { setStep, setStudents, students } = useAdminCreateUserStore();
  const [error, setError] = useState<string | null>();
  console.log({ error });

  const [fileInfo, setFileInfo] = useState({
    name: "",
    size: 0,
    type: "",
  });

   
  const [progress] = useState(100);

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
      const reader = new FileReader();

      reader.onload = (event) => {
        try {
          if (event.target) {
            const arrayBuffer = event.target.result as ArrayBuffer;
            const data = new Uint8Array(arrayBuffer);
            const workbook = XLSX.read(data, { type: "array" });
            const wsname = workbook.SheetNames[0];
            const ws = workbook.Sheets[wsname];
            const parsedData = XLSX.utils.sheet_to_json(ws) as CreateStudent[];

            if (parsedData.length === 0) {
              setError("The file is empty or contains no valid data.");
              return;
            }
            setStudents(parsedData);
            console.log("calling users");
          }
        } catch (error) {
          setError("An Error occurred while parsing the file. Please check the file format and try again.");
          console.log(error);
        }
      };

      reader.onerror = () => {
        setError("An error occurred while reading the file. Please try again.");
      };
      reader.readAsArrayBuffer(file);
    }
  }

  console.log({ students });
  return (
    <DialogContent
      showCloseButton={false}
      className={"bg-transparent gap-4 p-0 border-none shadow-none w-full max-w-[700px] max-h-[95vh] overflow-y-auto"}
    >
      <div className="flex justify-end ">
        <DialogClose className="bg-white rounded-full size-10 flex justify-center items-center">
          <X size={20} color="#506375" />
        </DialogClose>
      </div>
      <div className="bg-white rounded-lg px-8 py-12">
        <div className="">
          <div className="flex gap-4">
            <StepControl />
            <div className="">
              <DialogTitle className="font-bold text-lg text-black mb-1 leading-[24.3px]">Add students</DialogTitle>
              <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">Upload CSV/XLS</DialogDescription>
            </div>
          </div>
          <hr className="mt-4 mb-6" />
        </div>
        <div>
          <UserFileUpload form={form} fileInfo={fileInfo} handleFiles={handleFiles} progress={progress} />
        </div>
        <div className="flex justify-end gap-[10px] mt-6">
          <DialogClose className="rounded-[5px] bg-white border border-grey-200 font-medium text-sm text-[#4A40BF] h-auto py-[15.5px] px-4">
            Close
          </DialogClose>
          {students?.length > 0 && (
            <Button
              onClick={() => setStep(3)}
              className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
            >
              Extract Data
            </Button>
          )}
        </div>
      </div>
    </DialogContent>
  );
};

export default AddStudentFIleUpload;
