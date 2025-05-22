import { basicInfoResultMgt } from "@/components/teacher/portal/class/classData";
import BasicProfileDetailOverviewCard from "@/components/teacher/portal/class/students/BasicProfileDetailOverviewCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import React,{FC} from "react";
import { StudentUserType } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import moment from "moment";

interface BasicInfoProps {
  studentInfo?: StudentUserType;
  age?: number
  club?: string
  dateOfBirth?:string
  gender?:string
  house?: string
  heightWeight?:string 
  classLevelName?: string
  sessionName?:string
}

const BasicInfo:FC<BasicInfoProps> = ({studentInfo,age,club,dateOfBirth,gender,house,heightWeight,classLevelName,sessionName}) => {

  const getDefinitionData = (index: number): string => {
    switch (index) {
      case 0:
        return classLevelName || "NA";
      case 1:
        return sessionName || "NA";
      case 2:
        return gender || "NA";
      case 3:
        return dateOfBirth ? moment(dateOfBirth).format("Do MMM YYYY") : "NA";
      case 4:
        return age?.toString() || "NA";
      case 5: 
        return club || "NA";
      case 6: 
        return house || "NA";
      case 7:
        return heightWeight || "NA";
      default:
        return "NA";
    }
  };
  return (
    <>
      <Card className="border border-grey-200 rounded-[10px]">
        <CardHeader>
          <CardTitle className="text-left font-bold text-base tracking-[0%] text-black mb-4">Basic Info:</CardTitle>
          <Separator />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4 items-center">
            <Image src={studentInfo?.avatarUrl || "/images/user.png"} alt="teacher profile" width={48} height={48} className="size-12 rounded-full" />
            <div className="space-y-2">
              <p className="font-medium text-sm tracking-[0%] text-grey-500"> {`${studentInfo?.firstName || "Joshua"} ${studentInfo?.lastName || "Adamson"}`}</p>
              <p className="font-medium text-black tracking-[0%]">{studentInfo?.admissionNumber || "ANS/2019/098"}</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {basicInfoResultMgt.map((item, index) => (
              <BasicProfileDetailOverviewCard key={index} definitionTerm={item.label} definitionData={getDefinitionData(index)} />
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default BasicInfo;
