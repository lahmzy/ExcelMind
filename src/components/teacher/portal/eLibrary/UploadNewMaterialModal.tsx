import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TEACHER_CREATE_LIBRARY_MATERIAL } from "@/hooks/graphql/mutations/eLibrary/create-material";
import useTeacherGetLibraryTopics from "@/hooks/graphql/queries/teacher/eLibrary/useTeacherGetLibraryTopics";
import { useTeacherAssignedSubjects } from "@/hooks/graphql/queries/teacher/useTeacherAssignedSubjects";
import { useTeacherClassLevels } from "@/hooks/graphql/queries/teacher/useTeacherClassLevels";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import useFileUpload from "@/hooks/useFileUpload";
import { useApolloClient, useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, X } from "lucide-react";
import { useParams } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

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

const uploadMaterialSchema = z
  .object({
    title: z.string().min(1, "Title is required").max(200, "Title must be less than 200 characters"),
    subject: z.string().min(1, "Subject is required"),
    topic: z.string().min(1, "Topic is required"),
    materialType: z.enum(["Article", "Video", "Link"]),
    linkUrl: z.string().optional(),
    articleFile: typeof window === "undefined" ? z.any() : z.instanceof(File).optional(),
    videoFile: typeof window === "undefined" ? z.any() : z.instanceof(File).optional(), // Keep this name for backward compatibility
  })
  .superRefine((data, ctx) => {
    // Validate based on material type
    if (data.materialType === "Link") {
      if (!data.linkUrl || data.linkUrl.trim() === "") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Link URL is required for Link material type",
          path: ["linkUrl"],
        });
      } else {
        // Basic URL validation
        try {
          new URL(data.linkUrl);
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Please enter a valid URL",
            path: ["linkUrl"],
          });
        }
      }
    } else if (data.materialType === "Article") {
      if (!data.articleFile) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please upload an article file",
          path: ["articleFile"],
        });
      }
    } else if (data.materialType === "Video") {
      if (!data.videoFile) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please upload a media file",
          path: ["videoFile"],
        });
      }
    }
  });

type FormData = z.infer<typeof uploadMaterialSchema>;

// Helper function to get file extension
const getFileExtension = (filename: string): string => {
  return filename.split(".").pop()?.toLowerCase() || "";
};

// Helper function to convert material type to API format
const getApiMaterialType = (materialType: MaterialType): string => {
  const materialTypeMap: Record<MaterialType, string> = {
    Article: "ARTICLE",
    Video: "VIDEO", // Always VIDEO for media files (images, videos, audio)
    Link: "LINK",
  };
  return materialTypeMap[materialType];
};

// Helper function to get file size in MB
const getFileSizeInMB = (file: File): number => {
  return Math.round((file.size / (1024 * 1024)) * 100) / 100; // Round to 2 decimal places
};

export default function UploadNewMaterialModal({ isOpen, onClose }: UploadMaterialModalProps) {
  const param = useParams();
  const { initiateFileUpload, loading: isFileUploading } = useFileUpload();
  const { isLoading: loadingSubjects, subjects } = useTeacherAssignedSubjects();
  const { classLevels: teacherClassLevel } = useTeacherClassLevels();

  const { user } = useCurrentUser();

  const client = useApolloClient();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(uploadMaterialSchema),
    defaultValues: {
      title: "",
      subject: param?.subject ? (param.subject as string) : "",
      topic: "",
      materialType: "Article",
      linkUrl: "",
      articleFile: undefined,
      videoFile: undefined,
    },
  });
  const selectedSubject = watch("subject");

  const { loading: loadingTopics, data: topics } = useTeacherGetLibraryTopics({
    subjectId: param?.subject ? (param?.subject as string) : selectedSubject,
  });

  const materialType = watch("materialType");

  const [createLibraryMaterial, { loading }] = useMutation(TEACHER_CREATE_LIBRARY_MATERIAL, {
    onCompleted: (data) => {
      toast.success("Library material created: " + data.teacher_createLibraryMaterial.title);
      client.refetchQueries({
        include: ["Teacher_getLibraryMaterials"], // The operation name from your query
      });
      handleClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // File upload handling for Article
  const articleDropzone = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setValue("articleFile", acceptedFiles[0], { shouldValidate: true });
      }
    },
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc", ".docx"],
      "application/vnd.ms-powerpoint": [".ppt", ".pptx"],
    },
    maxSize: 32 * 1024 * 1024, // 32MB
    onDropRejected: (fileRejections) => {
      const rejection = fileRejections[0];
      if (rejection.errors[0].code === "file-too-large") {
        toast.error("File is too large. Maximum size is 32MB.");
      } else if (rejection.errors[0].code === "file-invalid-type") {
        toast.error("Invalid file type. Please upload PDF, DOC, DOCX, PPT, or PPTX files.");
      }
    },
  });

  // File upload handling for Video
  const videoDropzone = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setValue("videoFile", acceptedFiles[0], { shouldValidate: true });
      }
    },
    accept: {
      // Video formats
      "video/mp4": [".mp4"],
      "video/x-msvideo": [".avi"],
      "video/webm": [".webm"],
      // Image formats
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
      // Audio formats
      "audio/mpeg": [".mp3"],
      "audio/wav": [".wav"],
      "audio/ogg": [".ogg"],
      "audio/aac": [".aac"],
      "audio/m4a": [".m4a"],
    },
    maxSize: 32 * 1024 * 1024, // 32MB
    onDropRejected: (fileRejections) => {
      const rejection = fileRejections[0];
      if (rejection.errors[0].code === "file-too-large") {
        toast.error("File is too large. Maximum size is 32MB.");
      } else if (rejection.errors[0].code === "file-invalid-type") {
        toast.error("Invalid file type. Please upload video, image, or audio files.");
      }
    },
  });

  // Get current file and dropzone based on material type
  const getCurrentFile = () => {
    return materialType === "Article" ? watch("articleFile") : watch("videoFile");
  };

  const getCurrentDropzone = () => {
    return materialType === "Article" ? articleDropzone : videoDropzone;
  };

  // Remove file function
  const removeFile = () => {
    if (materialType === "Article") {
      setValue("articleFile", undefined, { shouldValidate: true });
    } else if (materialType === "Video") {
      setValue("videoFile", undefined, { shouldValidate: true });
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  // Form submission handler
  const onSubmit = async (data: FormData) => {
    console.log(data);
    try {
      let fileUrl = "";
      let fileExtension = "";
      let fileSize = 0;

      console.log(fileUrl, "File uploaded URL");

      // Upload file if it's not a link
      if (data.materialType !== "Link") {
        const fileToUpload = data.materialType === "Article" ? data.articleFile : data.videoFile;
        if (fileToUpload) {
          const uploadResult = await initiateFileUpload(fileToUpload);
          if (!uploadResult) {
            throw new Error("File upload failed");
          }
          fileUrl = uploadResult;
          fileExtension = getFileExtension(fileToUpload.name);
          fileSize = getFileSizeInMB(fileToUpload);
          console.log(fileUrl, "File uploaded URL");
          console.log(fileExtension, "File extension");
          console.log(fileSize, "File size in MB");
        }
      }

      // Get dynamic material type for API (updated to consider file type)
      const apiMaterialType = getApiMaterialType(data.materialType);

      // Create library material
      await createLibraryMaterial({
        variables: {
          input: {
            title: data.title,
            subjectId: data.subject,
            classLevelIds: teacherClassLevel.flatMap((item) => item?.id),
            // organizationId: param?.organizationId,
            fileExtension: data.materialType === "Link" ? "" : fileExtension,
            fileSize: data.materialType === "Link" ? 0 : fileSize,
            topicId: data.topic,
            materialType: apiMaterialType,
            fileUrl: data.materialType === "Link" ? data.linkUrl : fileUrl,
          },
        },
      });
    } catch (error) {
      console.error("Error creating library material:", error);
      toast.error("Failed to create library material. Please try again.");
    }
  };

  // Handle material type change
  const handleMaterialTypeChange = (value: MaterialType) => {
    setValue("materialType", value);
    // Clear files and URL when switching types
    if (value !== "Link") {
      setValue("linkUrl", "");
    }
    if (value !== "Article") {
      setValue("articleFile", undefined);
    }
    if (value !== "Video") {
      setValue("videoFile", undefined);
    }
  };

  const currentFile = getCurrentFile();
  const currentDropzone = getCurrentDropzone();
  const isLoading = loading || isFileUploading;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md md:max-w-[762px] h-[90%] overflow-auto">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-[24px] font-medium">Upload New Material</DialogTitle>
          <Button variant="ghost" size="icon" onClick={handleClose} className="h-6 w-6 rounded-full border-2">
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-7 py-2">
          {/* Title field */}
          <div className="grid gap-2">
            <Label htmlFor="title" className="text-sm text-gray-500">
              Title *
            </Label>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id="title"
                  className={`col-span-3 h-[54px] ${errors.title ? "border-red-500" : ""}`}
                  placeholder="Enter material title"
                />
              )}
            />
            {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
          </div>

          {/* Subject and Topic fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="subject" className="text-sm text-gray-500">
                Subject *
              </Label>
              {loadingSubjects ? (
                <Loader2 className="animate-spin" size={12} />
              ) : (
                <Controller
                  name="subject"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange} disabled={!!param.subject}>
                      <SelectTrigger id="subject" className={`h-[54px] ${errors.subject ? "border-red-500" : ""}`}>
                        <SelectValue placeholder="Select Subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects?.map((subject) => (
                          <SelectItem
                            key={subject?.id}
                            value={subject?.id}
                            className="data-[state=highlighted]:bg-[#CFE5FC] focus:bg-[#CFE5FC] capitalize"
                          >
                            {subject.subjectName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              )}
              {errors.subject && <p className="text-sm text-red-500">{errors.subject.message}</p>}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="topic" className="text-sm text-gray-500">
                Select Topic *
              </Label>
              {loadingTopics ? (
                <Loader2 className="animate-spin" size={12} />
              ) : (
                <Controller
                  name="topic"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="topic" className={`h-[54px] ${errors.topic ? "border-red-500" : ""}`}>
                        <SelectValue placeholder="Select Topic" />
                      </SelectTrigger>
                      <SelectContent>
                        {topics?.map((topic) => (
                          <SelectItem
                            key={topic?.id}
                            value={topic?.id}
                            className="data-[state=highlighted]:bg-[#CFE5FC] focus:bg-[#CFE5FC] capitalize"
                          >
                            {topic.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              )}
              {errors.topic && <p className="text-sm text-red-500">{errors.topic.message}</p>}
            </div>
          </div>

          {/* Material Type selection */}
          <div className="grid gap-2">
            <Label className="text-sm text-gray-500">Material Type *</Label>
            <Controller
              name="materialType"
              control={control}
              render={({ field }) => (
                <RadioGroup value={field.value} onValueChange={handleMaterialTypeChange} className="flex space-x-4">
                  {materialOptions.map((option) => (
                    <Label
                      key={option.id}
                      htmlFor={option.id}
                      className={`flex items-center space-x-2 cursor-pointer gap-2 border ${
                        materialType === option.value ? "border-[#094989]" : "border"
                      } w-[87px] h-[48px] justify-center rounded-[5px]`}
                    >
                      <RadioGroupItem value={option.value} id={option.id} className="pt-[1px] border-[#094989]" />
                      {option.label === "Video" ? "Media" : option.label}
                    </Label>
                  ))}
                </RadioGroup>
              )}
            />
          </div>

          {/* Content based on material type */}
          {materialType === "Link" ? (
            <div className="grid gap-2">
              <Label htmlFor="link-url" className="text-sm text-gray-500">
                Link URL *
              </Label>
              <Controller
                name="linkUrl"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="link-url"
                    placeholder="https://www.example.com"
                    className={`h-[54px] ${errors.linkUrl ? "border-red-500" : ""}`}
                  />
                )}
              />
              {errors.linkUrl && <p className="text-sm text-red-500">{errors.linkUrl.message}</p>}
            </div>
          ) : (
            <div className="grid gap-2">
              <Label className="text-sm text-gray-500">
                {materialType === "Article" ? "Upload Article *" : "Upload Media *"}
              </Label>
              <div className="relative">
                <div
                  {...currentDropzone.getRootProps()}
                  className={`border-2 border-dashed rounded-md p-6 text-center cursor-pointer transition-colors
                    ${currentDropzone.isDragActive ? "border-blue-600 bg-blue-50" : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"}
                    ${currentFile ? "border-green-400 bg-green-50" : ""}
                    ${(materialType === "Article" && errors.articleFile) || (materialType === "Video" && errors.videoFile) ? "border-red-500" : ""}`}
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
                    <div className="text-xs text-gray-500">
                      {materialType === "Article" ? (
                        "Supported formats: PDF, DOC, DOCX, PPT, PPTX"
                      ) : (
                        <p>
                          Supported formats: <span className="font-semibold">Videos</span> (MP4, AVI, WEBM),{" "}
                          <span className="font-semibold">Images</span> (JPG, PNG, WEBP),{" "}
                          <span className="font-semibold">Audio</span> (MP3, WAV, OGG, M4a, AAC)
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                {!currentFile && <p className="text-xs text-gray-400 mt-2">Maximum size: 32MB</p>}
                {/* Close button - only show when file is uploaded */}
                {currentFile && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={removeFile}
                    className="absolute top-2 right-2 h-6 w-6 rounded-full bg-red-500 hover:bg-red-600 text-white"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
              {materialType === "Article" && errors.articleFile && (
                <p className="text-sm text-red-500">{errors.articleFile.message?.toString()}</p>
              )}
              {materialType === "Video" && errors.videoFile && (
                <p className="text-sm text-red-500">{errors.videoFile.message?.toString()}</p>
              )}
            </div>
          )}

          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-primary-blue-300 text-white h-[39px]" disabled={loading}>
              {isLoading ? "Uploading..." : "Upload"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
