// app/components/ELibrary.tsx
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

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
  {
    id: "history",
    title: "History",
    imageUrl: "/images/mathematics.jpg",
    href: "/teacher/e-library/history",
  },
  {
    id: "literature",
    title: "Literature",
    imageUrl: "/images/mathematics.jpg",
    href: "/teacher/e-library/literature",
  },
  {
    id: "french",
    title: "French",
    imageUrl: "/images/mathematics.jpg",
    href: "/teacher/e-library/french",
  },
  {
    id: "business",
    title: "Business",
    imageUrl: "/images/mathematics.jpg",
    href: "/teacher/e-library/business",
  },
  {
    id: "chemistry",
    title: "Chemistry",
    imageUrl: "/images/mathematics.jpg",
    href: "/teacher/e-library/chemistry",
  },
  {
    id: "physics",
    title: "Physics",
    imageUrl: "/images/mathematics.jpg",
    href: "/teacher/e-library/physics",
  },
];

const ELibraryPage: React.FC = () => {
  return (
    <div className="w-full ">
      <div className="flex flex-wrap gap-5 justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">E- Library</h1>
          <p className="text-sm text-gray-600">Get Resources to read and watch for each subject.</p>
        </div>
        <Button className="bg-primary-blue-300 text-white px-4 py-2 rounded-md flex items-center gap-2">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {subjects.map((subject) => (
          <Link key={subject.id} href={subject.href} className="">
            <div className="bg-white flex flex-col justify-between items-center p-4 rounded-[24px] min-h-[224px] overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer">
              <div className="relative overflow-hidden h-40 bg-red-600 rounded-[24px] w-full">
                <Image src={subject.imageUrl} alt={subject.title} layout="fill" objectFit="cover" className="h-full w-full" />
              </div>
              <div className="  border-gray-100 mt-5">
                <h3 className="text-center font-medium text-gray-800 text-[18px]">{subject.title}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ELibraryPage;
