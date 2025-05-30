"use client";

import Topics from "@/components/teacher/portal/eLibrary/Topics";
import { UploadMaterialModal } from "@/components/teacher/portal/eLibrary/UploadMaterialModal";
import UploadNewMaterialModal from "@/components/teacher/portal/eLibrary/UploadNewMaterialModal";
import VideoManagerTabs from "@/components/teacher/portal/eLibrary/Videos";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TEACHER_CREATE_LIBRARY_TOPIC } from "@/hooks/graphql/mutations/eLibrary/create-topic";
import useTeacherGetSubjectById from "@/hooks/graphql/queries/eLibrary/useTeacherGetSubjectById";
import { useMutation } from "@apollo/client";
import { ArrowLeft } from "iconsax-react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";

type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

const SubjectPage = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showNewMaterialModal, setShowNewMaterialModal] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const param = useParams();

  const { loading, error, subject } = useTeacherGetSubjectById(
    Array.isArray(param?.subject) ? param.subject[0] : param?.subject || "",
  );

  console.log(subject, "subject data from query");

  const [createLibraryTopic, { loading: createTopicLoading }] = useMutation(TEACHER_CREATE_LIBRARY_TOPIC, {
    onCompleted: (data) => {
      toast.success(data.teacher_createLibraryTopic.message);
      // you can also use data.teacher_createLibraryTopic.id, etc.
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = async () => {
    await createLibraryTopic({
      variables: {
        input: {
          name: "Chapter 1: Introduction",
          description: "Basics of GraphQL",
          subjectId: "abc123",
          organizationId: "org456",
        },
      },
    });
  };

  const handleUploadClick = () => {
    setShowUploadModal(true);
  };

  const handleSubjectTeacherClick = () => {
    setShowUploadModal(false);
    setShowNewMaterialModal(true);
  };

  const handleCloseUploadModal = () => {
    setShowUploadModal(false);
  };

  const handleCloseNewMaterialModal = () => {
    setShowNewMaterialModal(false);
  };

  const generateBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
    const pathParts = pathname
      .split("/")
      .filter((part) => part)
      .filter((item) => item !== "teacher");
    return pathParts.map((part, index) => {
      const path = `/teacher/${pathParts.slice(0, index + 1).join("/")}`;
      return {
        label: part.charAt(0).toUpperCase() + part.slice(1),
        path,
        isActive: index === pathParts.length - 1,
      };
    });
  };

  const breadcrumbs = generateBreadcrumbs(pathname);
  return (
    <div className="space-y-10">
      <div className="">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {breadcrumbs.map((item) => (
              <React.Fragment key={item.path}>
                {item.isActive ? (
                  // <h1 className="text-black">{item.label}</h1>
                  <h1>{subject?.subjectName}</h1>
                ) : (
                  <>
                    <Link href={item.path} className="text-gray-400 hover:text-gray-600">
                      <h1>{item.label}</h1>
                    </Link>
                    <ChevronRight className="h-5 w-4 font-bold" />
                  </>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row   justify-between gap-5 mt-5">
          <div className="flex items-center gap-5">
            <div className="border border-black rounded-full p-1 cursor-pointer" onClick={() => router.back()}>
              <ArrowLeft color="#4B5563" size="20" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 capitalize">{subject?.subjectName}</h1>
          </div>

          <div className="flex gap-4 items-center">
            {/* <Select>
            <SelectTrigger className="w-[116px]  border-[0.5px] border-primary-blue-300 bg-transparent">
              <SelectValue placeholder="2B" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={"1"}>2B</SelectItem>
            </SelectContent>
          </Select> */}
            <div></div>
            <Button
              className="bg-primary-blue-300 text-white px-4 py-2 rounded-md flex items-center gap-2"
              onClick={handleUploadClick}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  clipRule="evenodd"
                />
              </svg>
              Upload Material
            </Button>
          </div>
        </div>
      </div>

      <div className="flex justify-between gap-10 flex-col md:flex-row">
        <Topics />
        <VideoManagerTabs />
      </div>

      {/* Modals */}
      <UploadMaterialModal
        isOpen={showUploadModal}
        onClose={handleCloseUploadModal}
        onSubjectTeacherClick={handleSubjectTeacherClick}
      />

      <UploadNewMaterialModal isOpen={showNewMaterialModal} onClose={() => setShowNewMaterialModal(false)} />
    </div>
  );
};

export default SubjectPage;
