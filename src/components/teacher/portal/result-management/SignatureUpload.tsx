import { Button } from "@/components/ui/button";
import { DocumentUpload } from "iconsax-react";
import { Check } from "lucide-react";
import { FC, useCallback, useState } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import { toast } from "sonner";
import useFileUpload from "@/hooks/useFileUpload";

interface SignatureUploadProps {
  handleClose: () => void;
  handleUseSignature:(signature:string) => void
  isLoading:boolean
}

const SignatureUpload:FC<SignatureUploadProps> = ({handleClose,handleUseSignature,isLoading}) => {
  const [file, setFile] = useState<File | null>(null);
  const [saveForLater, setSaveForLater] = useState(false);

  const { initiateFileUpload, loading: isFileUploading } = useFileUpload();

  const onDrop = useCallback((acceptedFiles: File[], fileRejections: FileRejection[]) => {
    if (fileRejections.length > 0) {
      toast.error(`Unsupported file type: ${fileRejections[0].file.name}`);
      return;
    }
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "image/jpeg": [".jpeg", ".jpg"],
      "image/png": [".png"],
      "application/pdf": [".pdf"],
    },
  });

  const handleSaveToggle = () => {
    setSaveForLater(!saveForLater);
  };
  

  const handleSignatureUpload = async () => {
    if (!file) return;

    let fileUploadUrl = "";
    if (file && typeof file === "object" && "size" in file) {
      fileUploadUrl = (await initiateFileUpload(file)) || "";

      handleUseSignature(fileUploadUrl)
    }

    console.log("Using signature:", file);
  };

  return (
    <div>
      <main
        {...getRootProps()}
        className={`
      border-2 border-dashed border-grey-400 min-h-[139px] flex flex-col items-center justify-center
      rounded-lg p-8 text-center cursor-pointer
      transition-colors duration-200 ease-in-out
      ${file ? "bg-[#E4F4E3]" : "bg-[#F2F5F8]"}
    `}
      >
        <input {...getInputProps()} />

        {file ? <Check size={38} color="#4BB543" /> : <DocumentUpload size={20} color="#8999A9" />}

        <div className="mt-4 text-gray-700">
          {file ? (
            <p className="text-em-black font-medium text-sm">
              Uploaded: <span className="font-normal">{file.name}</span>
            </p>
          ) : isDragActive ? (
            <span className="text-em-black font-normal text-sm">Release to upload</span>
          ) : (
            <div className="flex flex-col gap-2">
              <p className="text-em-black font-normal text-sm">
                Drag & drop or <span className="text-[#0000EE] font-bold">Choose Image</span> to upload{" "}
              </p>
              <span className="inilne-block font-medium text-xs text-grey-500">Supported formats: JPEG, PNG, PDF</span>
            </div>
          )}
        </div>
      </main>
      <p className="font-normal text-xs text-grey-500 mt-3">Maximum size: 32MB</p>
      <footer className="mt-5">
      <div className="flex items-center justify-between w-full ">
        <div className="flex items-center">
          <span className="mr-3 text-sm">Save for use later</span>
          <div 
            className={`w-10 h-6 rounded-full p-1 cursor-pointer ${saveForLater ? 'bg-blue-500' : 'bg-gray-200'}`}
            onClick={handleSaveToggle}
          >
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${saveForLater ? 'translate-x-4' : ''}`}></div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-end space-x-2 w-full">
        <button
          onClick={handleClose}
          className="px-4 py-2 border border-gray-300 rounded-[5px] text-primary-blue-300 hover:bg-gray-50"
          type="button"
        >
          Cancel
        </button>
        <Button 
          onClick={handleSignatureUpload}
          className="px-4 py-[10px] bg-primary-blue-300 font-medium text-white rounded-[5px]"
          type="button"
        >
          {isLoading ? "Uploading..." : " Use Signature"}
        </Button>
      </div>
      </footer>
    </div>
  );
};

export default SignatureUpload;
