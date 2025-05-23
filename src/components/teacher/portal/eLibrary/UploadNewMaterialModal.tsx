import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X } from "lucide-react";
import { useState } from "react";
import { useDropzone } from "react-dropzone";

type MaterialType = "Article" | "Link" | "Video";

const classes = ["Grade 2B", "Grade 3A", "Grade 3B", "Grade 4A"];

const materialOptions = [
  { label: "Article", value: "Article", id: "article" },
  { label: "Link", value: "Link", id: "link" },
  { label: "Video", value: "Video", id: "video" },
];

interface UploadMaterialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubjectTeacherClick?: () => void;
}

export default function UploadNewMaterialModal({ isOpen, onClose }: UploadMaterialModalProps) {
  const [open, setOpen] = useState(true);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [topic, setTopic] = useState("Calculus");
  const [materialType, setMaterialType] = useState<MaterialType>("Article");
  const [linkUrl, setLinkUrl] = useState("");

  // Separate file states for Article and Video
  const [articleFile, setArticleFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  // File upload handling for Article
  const articleDropzone = useDropzone({
    onDrop: (acceptedFiles) => {
      setArticleFile(acceptedFiles[0]);
    },
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc", ".docx"],
      "application/vnd.ms-powerpoint": [".ppt", ".pptx"],
    },
    maxSize: 32 * 1024 * 1024, // 32MB
  });

  // File upload handling for Video
  const videoDropzone = useDropzone({
    onDrop: (acceptedFiles) => {
      setVideoFile(acceptedFiles[0]);
    },
    accept: {
      "video/mp4": [".mp4"],
      "video/x-msvideo": [".avi"],
      "video/webm": [".webm"],
      "video/quicktime": [".mov"],
    },
    maxSize: 32 * 1024 * 1024, // 32MB
  });

  // Get current file and dropzone based on material type
  const getCurrentFile = () => {
    return materialType === "Article" ? articleFile : videoFile;
  };

  const getCurrentDropzone = () => {
    return materialType === "Article" ? articleDropzone : videoDropzone;
  };

  // Remove file function
  const removeFile = () => {
    if (materialType === "Article") {
      setArticleFile(null);
    } else if (materialType === "Video") {
      setVideoFile(null);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleUpload = () => {
    // Handle upload logic here
    console.log({
      title,
      subject,
      topic,
      materialType,
      linkUrl: materialType === "Link" ? linkUrl : undefined,
      articleFile: materialType === "Article" ? articleFile : undefined,
      videoFile: materialType === "Video" ? videoFile : undefined,
    });

    // Close the modal after upload
    setOpen(false);
  };

  // Clear files when material type changes (optional)
  const handleMaterialTypeChange = (value: MaterialType) => {
    setMaterialType(value);
    // Optionally clear the URL when switching away from Link
    if (value !== "Link") {
      setLinkUrl("");
    }
  };

  const currentFile = getCurrentFile();
  const currentDropzone = getCurrentDropzone();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md md:max-w-[762px] h-[90%] overflow-auto">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-[24px] font-medium">Upload New Material</DialogTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-6 w-6 rounded-full border-2">
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="grid gap-7 py-2">
          {/* Title field */}
          <div className="grid gap-2">
            <Label htmlFor="title" className="text-sm text-gray-500">
              Title
            </Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3  h-[54px]" />
          </div>

          {/* Subject and Topic fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="subject" className="text-sm text-gray-500">
                Subject
              </Label>
              <Select value={subject} onValueChange={setSubject}>
                <SelectTrigger id="subject" className="h-[54px]">
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mathematics" className="data-[state=highlighted]:bg-[#CFE5FC] focus:bg-[#CFE5FC]">
                    Mathematics
                  </SelectItem>
                  <SelectItem value="Further Mathematics" className="data-[state=highlighted]:bg-[#CFE5FC] focus:bg-[#CFE5FC]">
                    Further Mathematics
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="topic" className="text-sm text-gray-500">
                Select Topic
              </Label>
              <Select value={topic} onValueChange={setTopic}>
                <SelectTrigger id="topic" className="h-[54px]">
                  <SelectValue placeholder="Select Topic" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Calculus" className="data-[state=highlighted]:bg-[#CFE5FC] focus:bg-[#CFE5FC]">
                    Calculus
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Class field */}
          <div className="grid gap-2">
            <Label htmlFor="class" className="text-sm text-gray-500">
              Class
            </Label>
            <Select defaultValue="Grade 2B">
              <SelectTrigger id="class" className="h-[54px]">
                <SelectValue placeholder="Select Class" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((className) => (
                  <SelectItem
                    key={className}
                    value={className}
                    className="data-[state=highlighted]:bg-[#CFE5FC] focus:bg-[#CFE5FC]"
                  >
                    {className}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Material Type selection */}
          <div className="grid gap-2">
            <Label className="text-sm text-gray-500">Material Type</Label>
            <RadioGroup value={materialType} onValueChange={handleMaterialTypeChange} className="flex space-x-4">
              {materialOptions.map((option) => (
                <Label
                  key={option.id}
                  htmlFor={option.id}
                  className={`flex items-center space-x-2 cursor-pointer gap-2 border ${
                    materialType === option.value ? "border-[#094989]" : "border"
                  } w-[87px] h-[48px] justify-center rounded-[5px]`}
                >
                  <RadioGroupItem value={option.value} id={option.id} className="pt-[1px] border-[#094989]" />
                  {option.label}
                </Label>
              ))}
            </RadioGroup>
          </div>

          {/* Content based on material type */}
          {materialType === "Link" ? (
            <div className="grid gap-2">
              <Label htmlFor="link-url" className="text-sm text-gray-500">
                Link URL
              </Label>
              <Input
                id="link-url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="www.yourlinkgoeshere"
                className="h-[54px]"
              />
            </div>
          ) : (
            <div className="grid gap-2">
              <div className="relative">
                <div
                  {...currentDropzone.getRootProps()}
                  className={`border-2 border-dashed border-blue-600 rounded-md p-6 text-center cursor-pointer transition-colors
                    ${currentDropzone.isDragActive ? " bg-blue-50" : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"}
                    ${currentFile ? "border-green-400 bg-green-50" : ""}`}
                >
                  <input {...currentDropzone.getInputProps()} />
                  <div className="flex flex-col items-center justify-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <div className="text-sm text-gray-600">
                      {currentFile ? (
                        `Selected file: ${currentFile.name}`
                      ) : currentDropzone.isDragActive ? (
                        "Drop the file here..."
                      ) : (
                        <p>
                          Drag & drop or <span className="text-[#0000EE] font-semibold">Choose file</span> to upload
                        </p>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">
                      {materialType === "Article"
                        ? "Supported formats: pdf, ppt, docx"
                        : "Supported formats: MP4, MOV, MKV, WEBM"}
                    </p>
                  </div>
                </div>
                {!currentFile && <p className="text-xs text-gray-400 mt-2">Maximum size: 32MB</p>}
                {/* Close button - only show when file is uploaded */}
                {currentFile && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={removeFile}
                    className="absolute top-2 right-2 h-6 w-6 rounded-full bg-red-500 hover:bg-red-600 text-white"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleUpload} className="bg-primary-blue-300  text-white h-[39px]">
            Upload
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
