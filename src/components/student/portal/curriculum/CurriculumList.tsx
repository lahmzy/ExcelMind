"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useStudentClassCurriculum } from "@/hooks/graphql/queries/student/useStudentClassCurriculum";
import Image from "next/image";
import File from "./File";

const CurriculumList = () => {
  const isEmpty = true;
  const { isLoading, data } = useStudentClassCurriculum();
  console.log({ data });
  return (
    <>
      {isLoading ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          <Skeleton className="h-[280px] w-full bg-white" />
          <Skeleton className="h-[280px] w-full bg-white" />
          <Skeleton className="h-[280px] w-full bg-white" />
        </div>
      ) : data && data?.length > 0 ? (
        <div className="">
          <p className="text-lg font-medium text-[#110C11BF] mb-4">Subject Curriculum</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">{data?.map((item) => <File key={item.id} {...item} />)}</div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-[14px]">
          <div className="size-[100px] rounded-full bg-grey-300 flex items-center justify-center">
            <Image src="/images/book.png" alt="empty state" width={90} height={90} />
          </div>
          <p className="text-grey-400 text-lg font-bold text-center">No Curriculum Uploaded Yet!</p>
        </div>
      )}
    </>
  );
};
export default CurriculumList;
