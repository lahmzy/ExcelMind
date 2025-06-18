"use client";

import ControlledModal from "@/components/modal/ControlledModal";
// app/components/ELibrary.tsx
import { UploadMaterialModal } from "@/components/student/portal/eLibrary/UploadMaterialModal";
import UploadNewMaterialModal from "@/components/student/portal/eLibrary/UploadNewMaterialModal";
import { Button } from "@/components/ui/button";
import useStudentGetSubjects from "@/hooks/graphql/queries/student/e-library/useStudentGetSubjects";
import { useTeacherClassLevels } from "@/hooks/graphql/queries/teacher/useTeacherClassLevels";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import useUserInfo from "@/hooks/useUserInfo";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

// Define the subject card data structure
interface SubjectCard {
  id: string;
  title: string;
  imageUrl: string;
  href: string;
}

// Create an array of subjects to display
const subjects: SubjectCard[] = [
  {
    id: "mathematics",
    title: "Mathematics",
    imageUrl: "/images/mathematics.jpg",
    href: "/teacher/e-library/mathematics",
  },
  {
    id: "english",
    title: "English",
    imageUrl: "/images/mathematics.jpg",
    href: "/teacher/e-library/english",
  },
];

const ELibraryPage: React.FC = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showNewMaterialModal, setShowNewMaterialModal] = useState(false);
  const { classLevels: classLevel } = useTeacherClassLevels();

  const {user} = useCurrentUser()

  const classLevelId = user?.classLevelId || ""

  const { loading, error, data: subjects, message, status, refetch } = useStudentGetSubjects(classLevelId);

  // const user = useUserInfo();

  console.log(user, "ooo2")

  const handleUploadClick = () => {
    setShowUploadModal(true);
  };

  console.log(classLevel, "sss");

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

  return (
    <div className="w-full">
      {/* <div className="flex flex-wrap gap-5 justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">E- Library</h1>
          <p className="text-sm text-gray-600">Get Resources to read and watch for each subject.</p>
        </div>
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
      </div> */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {subjects?.map((subject) => (
          <Link key={subject.id} href={`/student/e-library/${subject.id}`} className="">
            <div className="bg-white flex flex-col justify-between items-center p-4 rounded-[24px] min-h-[224px] overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer">
              <div className="relative overflow-hidden h-40 bg-gray-200 rounded-[24px] w-full">
                <Image
                  src="/images/mathematics.jpg"
                  alt={subject.subjectName}
                  layout="fill"
                  objectFit="cover"
                  className="h-full w-full"
                />
              </div>
              <div className="border-gray-100 mt-5">
                <h3 className="text-center font-medium text-gray-800 text-[18px]">{subject.subjectName}</h3>
              </div>
            </div>
          </Link>
        ))}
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

export default ELibraryPage;
