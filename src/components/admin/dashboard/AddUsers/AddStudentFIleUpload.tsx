import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as XLSX from "xlsx";
import { z } from "zod";
import DialogCloseButton from "./DialogCloseButton";
import StepControl from "./StudentStepControl";
import StudentsUploadTemplates from "./StudentsUploadTemplates";
import UserFileUpload from "./UserFileUpload";
import DialogCloseX from "./teachers/TeacherDialogCloseX";

type FileInfo = {
  name: string;
  size: number;
  type: string;
};

const FormSchema = z.object({
  file: typeof window === "undefined" ? z.any().nullish() : z.instanceof(FileList).nullish(),
});

export type FormType = z.infer<typeof FormSchema>;

const AddStudentFIleUpload = () => {
  const { setStudentStep, setStudents, clearStudents, students } = useAdminCreateUserStore();
  const [error, setError] = useState<string[] | null>();
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);
  const { classesWithArms, isLoading } = useClassWithArms();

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
            const expectedHeaders = [
              "fullName",
              "email",
              "classLevelId",
              "admissionNumber",
              "parentEmail",
              "parentFullName",
              "parentPhone",
            ];
            const actualHeaders = XLSX.utils.sheet_to_json(ws, { header: 1 })[0] as string[];

            const missingHeaders = expectedHeaders.filter((header) => !actualHeaders.includes(header));

            if (missingHeaders.length > 0) {
              setError([...(error || []), `Missing headers: ${missingHeaders.join(", ")}`]);
              return;
            }

            // Convert numeric cells to strings
            for (const cell in ws) {
              if (cell[0] === "!") continue;

              const cellRef = ws[cell];
              if (cellRef) {
                if (cellRef.t === "n") {
                  cellRef.w = cellRef.v.toString();
                  cellRef.t = "s";
                }

                if (!cellRef.w && cellRef.v !== undefined) {
                  cellRef.w = cellRef.v.toString();
                }
              }
            }
            // Parse the modified sheet
            const parsedData = XLSX.utils.sheet_to_json(ws, {
              raw: false,
              defval: "",
              header: 1,
            }) as string[][];

            if (parsedData.length === 0) {
              setError([...(error || []), "The file is empty or contains no valid data."]);
              return;
            }
            


            // Remove empty rows
            const nonEmptyRows = parsedData.filter((row) => row.some((cell) => cell !== ""));
            
            if (nonEmptyRows.length <= 1) {
              setError([...(error || []), "The file only contains empty rows. Please provide a valid file."]);
              return;
            }
            
            const headers = parsedData[0];

            const studentsData = nonEmptyRows.slice(1).map((row) => {
              return headers.reduce((studentObject, header, index) => {
              if (header === "classLevelId") {
                const armId = classesWithArms?.find((item) => 
                item.armTitle.toLowerCase() === row[index].toLowerCase()
                )?.armId;
                if (armId) studentObject[header as keyof CreateStudent] = armId;
              } else if (row[index]) {
                studentObject[header as keyof CreateStudent] = row[index];
              }
              return studentObject;
              }, {} as CreateStudent);
            });
            console.log({ studentsData });
            setStudents(studentsData);
          }
        } catch (err) {
          setError([...(error || []), "An Error occurred while parsing the file. Please check the file format and try again."]);
        }
      };

      reader.onerror = () => {
        setError([...(error || []), "An error occurred while reading the file. Please try again."]);
      };
      reader.readAsArrayBuffer(file);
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
                  Review the CSV file and correct the errors found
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
                setStudentStep(2);
                setError([]);
                setFileInfo(null);
                clearStudents();
              }}
              className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
            >
              Upload a different file
            </Button>
            <DialogClose
              onClick={() => {
                setStudentStep(1);
                clearStudents();
              }}
              className="rounded-[5px] bg-white border border-grey-200 font-medium text-sm text-[#4A40BF] h-auto py-[15.5px] px-4"
            >
              Close
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    );
  }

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
        <div className="flex justify-end">
          <StudentsUploadTemplates />
        </div>
        <div>
          <UserFileUpload setFileInfo={setFileInfo} form={form} fileInfo={fileInfo} handleFiles={handleFiles} />
        </div>
        <div className="flex justify-end gap-[10px] mt-6">
          <DialogCloseButton />
          {students?.length > 0 && (
            <Button
              onClick={() => setStudentStep(3)}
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
