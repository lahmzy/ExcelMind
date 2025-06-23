"use client";

import Topics from "@/components/student/portal/eLibrary/Topics";
import { UploadMaterialModal } from "@/components/student/portal/eLibrary/UploadMaterialModal";
import UploadNewMaterialModal from "@/components/student/portal/eLibrary/UploadNewMaterialModal";
import VideoManagerTabs from "@/components/student/portal/eLibrary/Videos";
import useStudentSubject from "@/hooks/graphql/queries/student/assignment/useStudentSubject";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { ArrowLeft } from "iconsax-react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";

type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

const SubjectPage = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showNewMaterialModal, setShowNewMaterialModal] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const param = useParams();
  const { user } = useCurrentUser();

  const { data: studentSubjects, loading } = useStudentSubject({ classLevelId: user?.classLevelId });

  const subject = studentSubjects?.find((subj) => subj.id === param.subject);
  // const { loading, error, subject } = useTeacherGetSubjectById(
  //   Array.isArray(param?.subject) ? param.subject[0] : param?.subject || "",
  // );

  const handleTopicChange = (topicId: string | null) => {
    setActiveTopicId(topicId);
  };

  const handleUploadClick = () => {
    setShowNewMaterialModal(true);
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
            {/* <Button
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
            </Button> */}
          </div>
        </div>
      </div>

      <div className="flex justify-between gap-10 flex-col md:flex-row">
        <Topics onTopicChange={handleTopicChange} />
        <VideoManagerTabs activeTopicId={activeTopicId} />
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
