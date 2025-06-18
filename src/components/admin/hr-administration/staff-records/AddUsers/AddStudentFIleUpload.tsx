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
import UserFileUpload from "./UserFileUpload";
import DialogCloseX from "./DialogCloseX";
import StaffUploadTemplates from "./StudentsUploadTemplates";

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
          const csvContent = event.target.result as string;
          
          // Parse CSV content
          const lines = csvContent.split('\n').filter(line => line.trim() !== '');
          
          if (lines.length === 0) {
            setError([...(error || []), "The file is empty or contains no valid data."]);
            return;
          }

          // Parse CSV rows (handle quoted fields)
          const parseCSVRow = (row: string): string[] => {
            const result: string[] = [];
            let current = '';
            let inQuotes = false;
            
            for (let i = 0; i < row.length; i++) {
              const char = row[i];
              
              if (char === '"') {
                if (inQuotes && row[i + 1] === '"') {
                  current += '"';
                  i++; // Skip next quote
                } else {
                  inQuotes = !inQuotes;
                }
              } else if (char === ',' && !inQuotes) {
                result.push(current.trim());
                current = '';
              } else {
                current += char;
              }
            }
            result.push(current.trim());
            return result;
          };

          const parsedData = lines.map(line => parseCSVRow(line));
          
          const expectedHeaders = [
            "Full name",
            "Email", 
            "Gender",
            "DOB",
            "Marital Status",
            "Employment type",
            "Date of Employment",
            "Contact Details",
            "Home Address",
            "Department",
            "next of kin name",
            "next of kin Relationship", 
            "next of kin Contact Details",
            "Bank Name",
            "Account Name",
            "Account Number",
            "Highest Educational Level",
            "Class of Degree",
            "Institution Attended"
          ];

          const actualHeaders = parsedData[0];
          
          // Check for missing headers (case-insensitive)
          const missingHeaders = expectedHeaders.filter(expectedHeader => 
            !actualHeaders.some(actualHeader => 
              actualHeader.toLowerCase().trim() === expectedHeader.toLowerCase().trim()
            )
          );

          if (missingHeaders.length > 0) {
            setError([...(error || []), `Missing headers: ${missingHeaders.join(", ")}`]);
            return;
          }

          // Remove empty rows
          const nonEmptyRows = parsedData.filter((row) => 
            row.some((cell) => cell !== "" && cell !== null && cell !== undefined)
          );
          
          if (nonEmptyRows.length <= 1) {
            setError([...(error || []), "The file only contains empty rows. Please provide a valid file."]);
            return;
          }
          
          const headers = nonEmptyRows[0];

          // Map CSV data to staff objects
          const staffData = nonEmptyRows.slice(1).map((row) => {
            return headers.reduce((staffObject: any, header, index) => {
              const value = row[index]?.trim() || "";
              
              // Map headers to object properties (normalize header names)
              const normalizedHeader = header.toLowerCase().trim();
              
              switch (normalizedHeader) {
                case "full name":
                  staffObject.fullName = value;
                  break;
                case "email":
                  staffObject.email = value;
                  break;
                case "gender":
                  staffObject.gender = value;
                  break;
                case "dob":
                  staffObject.dateOfBirth = value;
                  break;
                case "marital status":
                  staffObject.maritalStatus = value;
                  break;
                case "employment type":
                  staffObject.employmentType = value;
                  break;
                case "date of employment":
                  staffObject.dateOfEmployment = value;
                  break;
                case "contact details":
                  staffObject.contactDetails = value;
                  break;
                case "home address":
                  staffObject.homeAddress = value;
                  break;
                case "department":
                  staffObject.department = value;
                  break;
                case "next of kin name":
                  staffObject.nextOfKinName = value;
                  break;
                case "next of kin relationship":
                  staffObject.nextOfKinRelationship = value;
                  break;
                case "next of kin contact details":
                  staffObject.nextOfKinContact = value;
                  break;
                case "bank name":
                  staffObject.bankName = value;
                  break;
                case "account name":
                  staffObject.accountName = value;
                  break;
                case "account number":
                  staffObject.accountNumber = value;
                  break;
                case "highest educational level":
                  staffObject.educationLevel = value;
                  break;
                case "class of degree":
                  staffObject.degreeClass = value;
                  break;
                case "institution attended":
                  staffObject.institution = value;
                  break;
                default:
                  // Handle any unexpected headers
                  break;
              }
              
              return staffObject;
            }, {} as CreateStudent);
          });

          console.log({ staffData });
          setStudents(staffData); // Assuming you have a setStaff function similar to setStudents
        }
      } catch (err) {
        console.error("CSV parsing error:", err);
        setError([...(error || []), "An error occurred while parsing the CSV file. Please check the file format and try again."]);
      }
    };

    reader.onerror = () => {
      setError([...(error || []), "An error occurred while reading the file. Please try again."]);
    };

    // Read as text for CSV files
    reader.readAsText(file);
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
              <DialogTitle className="font-bold text-lg text-black mb-1 leading-[24.3px]">Add details</DialogTitle>
              <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">Upload CSV/XLS</DialogDescription>
            </div>
          </div>
          <hr className="mt-4 mb-6" />
        </div>
        <div className="flex justify-end">
          <StaffUploadTemplates />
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
