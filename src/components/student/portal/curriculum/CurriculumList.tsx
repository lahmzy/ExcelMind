"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useStudentClassCurriculum } from "@/hooks/graphql/queries/student/useStudentClassCurriculum";
import { useStudentSchoolSessionInfo } from "@/hooks/graphql/queries/student/useStudentSchoolSessionInfo";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import File from "./File";

const CurriculumList = () => {
  const { isLoading: isSessionInfoLoading, terms } = useStudentSchoolSessionInfo();
  const [term, setTerm] = useState("");

  const { isLoading, data } = useStudentClassCurriculum({ termId: term, });

  useEffect(() => {
    if (terms && terms.length > 0) {
      setTerm(terms?.find((item) => item.isCurrent)?.id || "");
    }
  }, [terms]);

  return (
    <Card className="shadow-none bg-white border-none">
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>Select Academic Term</CardTitle>
        {isSessionInfoLoading ? (
          <Loader2 className="animate-spin" />
        ) : (
          <Select onValueChange={setTerm} value={term}>
            <SelectTrigger className="py-2 px-4 w-fit rounded-xl border border-grey-400 h-[45px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {terms?.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item?.name || ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </CardHeader>
      <CardContent>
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
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {data?.filter((curr) => curr.status === "approved")?.map((item) => <File key={item.id} {...item} />)}
              </div>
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
      </CardContent>
    </Card>
  );
};
export default CurriculumList;
