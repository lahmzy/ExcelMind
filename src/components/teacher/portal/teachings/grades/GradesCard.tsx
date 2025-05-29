import { Button } from "@/components/ui/button";
import { Profile } from "iconsax-react";
import { FC } from "react";
import ClassAverageScore from "./ClassAverageScore";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface GradesCardProps {
  index: number;
  displayName: string;
  studentCount: number;
  pendingTasks: number;
}

const GradesCard: FC<GradesCardProps> = ({ index, displayName, studentCount, pendingTasks }) => {

  const pathName = usePathname();

  console.log("pathName", pathName);
  return (
    <div className="px-4 py-3 border border-grey-300 rounded-[8px] flex items-center gap-6">
      <ClassAverageScore classScore={6} totalScore={10} index={index} />
      <main>
        <div className="flex flex-col gap-3">
          <h2 className="font-bold text-base text-primary-blue-300">{displayName}</h2>
          <p className="flex gap-2 items-center">
            <Profile color="#094989" size={16} /> <span className="text-em-black font-normal text-xs">{studentCount} number</span>
          </p>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-error-red rounded-[3px] text-grey-500 font-medium text-xs"></span>
            <p className="text-xs whitespace-nowrap font-medium text-grey-500 flex items-center gap-2">Pending Tasks <span className="text-sm font-bold text-black">{pendingTasks || 0}</span></p>
          </div>
        </div>
       <Link href={`${pathName}/?tab=grades&gradeId=1`} >
         <Button className="text-primary-blue-300 bg-background font-medium text-sm rounded-[5px] border border-blue-300 px-4 h-[38px] mt-2">View Class Results</Button>
       </Link>
      </main>
    </div>
  );
};

export default GradesCard;
