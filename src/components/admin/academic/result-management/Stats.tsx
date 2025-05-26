import { ClassResultStats} from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResults";
import { cn } from "@/lib/utils";
import { Document, DocumentForward, DocumentText, DocumentUpload } from "iconsax-react";
import React,{FC} from "react";

interface Props {
  title: string;
  value: number;
  id: number;
  Icon: React.ReactNode;
}

function Stat({ title, value, Icon }: Props) {
  function generateColor(title: string) {
    if (title) {
      switch (title.toLowerCase()) {
        case "total results":
          return "bg-primary-light-blue-100";
        case "approved":
          return "bg-[#4BB54333] ";
        case "pending review":
          return "bg-[#F8A60A33]";
        case "no submission":
          return "bg-[#DB4A3533]";
        case "awaiting feedback":
          return "border border-warning-yellow";

        default:
          break;
      }
    }
    return "";
  }
  return (
    <div className="rounded-[10px] border border-grey-200 py-5 px-6 flex justify-between items-end gap-6">
      <div className="space-y-2">
        <p className="font-medium text-sm text-black">{title}</p>
        <p className="font-bold text-2xl text-[#474653] ">{value}</p>
      </div>
      <div className={cn("size-10 rounded-[100px] flex items-center justify-center", generateColor(title))}>{Icon}</div>
    </div>
  );
}

const data = [
  {
    id: 1,
    title: "Total Results",
    value: 0,
    Icon: <DocumentText color="#298ECE" size={16} />,
  },
  {
    id: 2,
    title: "Approved",
    value: 0,
    Icon: <DocumentUpload color="#4BB543" size={16} />,
  },
  {
    id: 3,
    title: "Pending Review",
    value: 45,
    Icon: <DocumentForward color="#F8A60A" size={16} />,
  },
  {
    id: 4,
    title: "No Submission",
    value: 0,
    Icon: <Document color="#DB4A35" size={16} />,
  },
  {
    id: 5,
    title: "Awaiting Feedback",
    value: 3,
    Icon: <DocumentForward color="#F8A60A" size={16} />,
  },
];

interface StatsProps {
 summaryStats: ClassResultStats
}


const Stats:FC<StatsProps> = ({summaryStats}) => {

   const getStatValue = (index: number): number => {
    switch (index) {
      case 0:
        return summaryStats?.totalResults || 0;
      case 1:
        return summaryStats?.approvedCount || 0;
      case 2:
        return summaryStats?.pendingReviewCount || 0;
      case 3:
        return summaryStats?.noSubmissionCount || 0;
      case 4:
        return summaryStats?.awaitingFeedbackCount || 0;
      default:
        return 0;
    }
  };

  return (
    <div className="grid grid-cols-4 gap-3 gap-y-4">
      {data.map((item,index) => (
        <Stat id={item.id} key={item.id} title={item.title} Icon={item.Icon} value={getStatValue(index)} />
      ))}
    </div>
  );
};

export default Stats;
