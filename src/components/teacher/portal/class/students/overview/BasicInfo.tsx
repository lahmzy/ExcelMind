import React from "react";
import BasicProfileDetailOverviewCard from "../BasicProfileDetailOverviewCard";

interface BasicInfoProps {
  basicInfo: {
    admissionNumber?: string;
    address?: string;
    age?: number;
    avatarUrl?: string;
    dateOfBirth?: string;
    email: string;
    fullName: string;
    gender?: string;
    id: string;
    phoneNumber?: string;
  };
}

const BasicInfo: React.FC<BasicInfoProps> = ({ basicInfo }) => {
  return (
    <div className="overview-shadow px-4 py-2 flex flex-col gap-8 rounded-[8px]">
      <h2 className="text-em-black font-medium text-sm">Basic Info:</h2>
      <div className="flex flex-col gap-4">
        <BasicProfileDetailOverviewCard definitionTerm="Registration Number" definitionData={basicInfo.admissionNumber || ""} />
        <BasicProfileDetailOverviewCard definitionTerm="Student's Email" definitionData={basicInfo.email || ""} />
        <BasicProfileDetailOverviewCard definitionTerm="Student's Phone Number" definitionData={basicInfo.phoneNumber || ""} />
        <BasicProfileDetailOverviewCard definitionTerm="Gender" definitionData={basicInfo.gender || ""} />
        <BasicProfileDetailOverviewCard definitionTerm="Date of Birth" definitionData={basicInfo.dateOfBirth || ""} />
        <BasicProfileDetailOverviewCard definitionTerm="Age" definitionData={basicInfo.age ? String(basicInfo.age) : ""} />
        <BasicProfileDetailOverviewCard definitionTerm="Address" definitionData={basicInfo.address || ""} />
      </div>
    </div>
  );
};

export default BasicInfo;
