import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useAssessmentsStructure } from "@/hooks/graphql/queries/admin/useAssessmentsStructure";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { useSchoolClasses } from "@/store/class-arms-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as XLSX from "xlsx";
import { z } from "zod";
import DialogCloseButton from "../DialogCloseButton";
import UserFileUpload from "../UserFileUpload";
import DialogCloseX from "./TeacherDialogCloseX";
import StepControl from "./TeacherStepControl";
import TeacherUploadTemplate from "./TeacherUploadTemplate";

type FileInfo = {
  name: string;
  size: number;
  type: string;
};

const FormSchema = z.object({
  file: typeof window === "undefined" ? z.any().nullish() : z.instanceof(FileList).nullish(),
});

export type FormType = z.infer<typeof FormSchema>;

const TeachersFileUpload = () => {
  const { setTeacherStep, setTeachers, clearTeachers } = useAdminCreateUserStore();
  const [error, setError] = useState<string[] | null>();
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);

  const { data: classesWithArms } = useSchoolClasses();

  const { classLevels } = useClassLevels();

  const { data: schoolSubjects } = useSchoolSubjects();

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

            // Check for the headers from our generated template
            const expectedHeaders = [
              "Full Name",
              "Email",
              "Assigned Classes",
              "Subjects",
              "Can Enroll (Yes/No)",
              "Class Teacher For",
            ];
            const firstRow = XLSX.utils.sheet_to_json(ws, { header: 1 })[0] as string[];

            // Map the Excel headers to our internal field names
            const headerMapping: Record<string, string> = {
              "Full Name": "fullName",
              Email: "email",
              "Assigned Classes": "assignedClasses",
              Subjects: "subjects",
              "Can Enroll (Yes/No)": "canEnroll",
              "Class Teacher For": "classTeacherFor",
            };

            // Check if we have all the headers we need
            const missingHeaders = expectedHeaders.filter((header) => !firstRow.includes(header));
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

            // Parse the sheet with original headers
            const rawData = XLSX.utils.sheet_to_json(ws, {
              raw: false,
              defval: "",
            }) as Record<string, string>[];

            if (rawData.length === 0) {
              setError([...(error || []), "The file is empty or contains no valid data."]);
              return;
            }
            // Remove empty rows
            const nonEmptyData = rawData.filter((row) =>
              Object.values(row).some((value) => value && value.toString().trim() !== ""),
            );

            console.log({ nonEmptyData });

            if (nonEmptyData.length < 1) {
              setError([...(error || []), "The file only contains empty rows. Please provide a valid file."]);
              return;
            }
            // Process the data with the new format
            const processedData = [];

            for (const row of nonEmptyData) {
              // Get the classes and subjects
              const assignedClassesString = row["Assigned Classes"] || "";
              const subjectsString = row["Subjects"] || "";
              const canEnrollValue = row["Can Enroll (Yes/No)"] || "";
              const classTeacherForValue = row["Class Teacher For"] || "";

              // Parse assigned classes (comma-separated list)
              const assignedClasses = assignedClassesString
                .split(",")
                .map((c) => c.trim())
                .filter((c) => c !== "");

              // Parse subject-class relationships
              const subjectEntries = subjectsString
                .split(",")
                .map((s) => s.trim())
                .filter((s) => s !== "");

              // Create a map of class to subjects
              const classToSubjects: Record<string, string[]> = {};

              // Initialize all assigned classes with empty subject arrays
              assignedClasses.forEach((cls) => {
                classToSubjects[cls] = [];
              });

              // Process each subject entry (could be "Subject" or "Subject(Class)")
              subjectEntries.forEach((entry) => {
                const match = entry.match(/^(.*?)(?:\((.*?)\))?$/);
                if (match) {
                  const [, subject, specificClass] = match;

                  if (specificClass) {
                    // If subject is for a specific class, add it to that class's subjects
                    if (classToSubjects[specificClass]) {
                      classToSubjects[specificClass].push(subject);
                    }
                  } else {
                    // If no specific class, add to all assigned classes
                    assignedClasses.forEach((cls) => {
                      classToSubjects[cls].push(subject);
                    });
                  }
                }
              });

              // Convert to the required format
              const mappedClasses = Object.entries(classToSubjects).map(([className, subjectName]) => ({
                classId: classLevels.find((item) => item.className === className)?.id || "",
                subjectIds:
                  subjectName.map((subject) => schoolSubjects?.find((schSub) => schSub.subjectName === subject)?.id || "") || [],
              }));

              // Determine canEnroll boolean value

              // Parse classTeacherFor (comma-separated list if multiple)
              const classTeacherFor = classTeacherForValue
                .split(",")
                .map((c) => c.trim())
                .filter((c) => c !== "")
                .map((cls) => classesWithArms.find((item) => item.armTitle === cls)?.armId || "");

              processedData.push({
                assignedClasses: mappedClasses,
                canEnroll: canEnrollValue,
                classTeacherFor,
                fullName: row["Full Name"],
                email: row["Email"],
              });
            }

            console.log({ processedData });
            // Set state with the processed data
            setTeachers(processedData);
          }
        } catch (err) {
          console.error(err);
          setError([...(error || []), "An error occurred while parsing the file. Please check the file format and try again."]);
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
                setTeacherStep(2);
                setError([]);
                setFileInfo(null);
                clearTeachers();
              }}
              className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
            >
              Upload a different file
            </Button>
            <DialogClose
              onClick={() => {
                setTeacherStep(1);
                clearTeachers();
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
        <DialogCloseX />
      </div>
      <div className="bg-white rounded-lg px-8 py-12">
        <div className="">
          <div className="flex gap-4">
            <StepControl />
            <div className="">
              <DialogTitle className="font-bold text-lg text-black mb-1 leading-[24.3px]">Add teachers</DialogTitle>
              <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">Upload CSV/XLS</DialogDescription>
            </div>
          </div>
          <hr className="mt-4 mb-6" />
        </div>
        <div>
          <div className="flex justify-end">
            <TeacherUploadTemplate />
          </div>
          <UserFileUpload form={form} fileInfo={fileInfo} handleFiles={handleFiles} setFileInfo={setFileInfo} />
        </div>
        <div className="flex justify-end gap-[10px] mt-6">
          <DialogCloseButton />
          {fileInfo?.type && (
            <Button
              onClick={() => setTeacherStep(3)}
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

export default TeachersFileUpload;
