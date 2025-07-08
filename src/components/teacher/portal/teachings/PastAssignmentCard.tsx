import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { More } from "iconsax-react";
import React from "react";
import SendReminder from "./SendReminder";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useAssessmentActionStore } from "@/store/teacher-assessment-store";

interface PastAssignmentCardProps {
  title: string;
  points: number;
  status: string;
  dueDate: string;
  assignedCount: number;
  submissionCount: number;
  gradedCount: number;
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
  assessmentId:string
}

const PastAssignmentCard: React.FC<PastAssignmentCardProps> = ({
  title,
  points,
  status,
  dueDate,
  assignedCount,
  submissionCount,
  gradedCount,
  viewSubmissions,
  setViewSubmissions,
  assessmentId
}) => {

    const { setAssessmentId } = useAssessmentActionStore();
  

  const pathName = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams()
  
    const handleViewSubmission = (assessmentId: string) => {
      setAssessmentId(assessmentId);
      setViewSubmissions(true);
      router.push(`${pathName}?tab=${searchParams?.get("tab")}&assessmentId=${assessmentId}`);
    };
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-[#CDDBEA]">
      {/* Left section with icon and title */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-[#DB4A35] rounded-full flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M16.6654 6.8763V15.0013C16.6654 17.5013 15.1737 18.3346 13.332 18.3346H6.66536C4.8237 18.3346 3.33203 17.5013 3.33203 15.0013V6.8763C3.33203 4.16797 4.8237 3.54297 6.66536 3.54297C6.66536 4.05964 6.87368 4.5263 7.21534 4.86797C7.55701 5.20963 8.0237 5.41797 8.54036 5.41797H11.457C12.4904 5.41797 13.332 4.5763 13.332 3.54297C15.1737 3.54297 16.6654 4.16797 16.6654 6.8763Z"
              stroke="#FFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.3346 3.54297C13.3346 4.5763 12.493 5.41797 11.4596 5.41797H8.54297C8.0263 5.41797 7.55961 5.20963 7.21795 4.86797C6.87628 4.5263 6.66797 4.05964 6.66797 3.54297C6.66797 2.50964 7.50964 1.66797 8.54297 1.66797H11.4596C11.9763 1.66797 12.443 1.87631 12.7847 2.21797C13.1263 2.55964 13.3346 3.0263 13.3346 3.54297Z"
              stroke="#FFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M6.66797 10.832H10.0013" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.66797 14.168H13.3346" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="flex flex-col">
          <h3 className="text-gray-900 font-medium">{title}</h3>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">{points} points</span>
            <span className="text-sm text-[#DB4A35] font-medium">• {status}</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-14 w-px bg-[#F8A60A] mx-4"></div>

      {/* Middle section with publish and due date */}
      <div className="flex items-center gap-8">
        <div className="flex flex-col">
          <span className="text-sm text-gray-500">Due date</span>
          <span className="text-sm text-gray-700">{dueDate}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-14 w-px bg-[#F8A60A] mx-4"></div>

      {/* Right section with assigned count and menu */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <span className="text-sm text-gray-500">Assigned to</span>
          <span className="text-sm text-gray-700">{assignedCount}</span>
        </div>

        {/* Divider */}
        <div className="h-14 w-px bg-[#F8A60A] mx-4"></div>

        <div className="flex flex-col">
          <span className="text-sm text-gray-500">Submission</span>
          <span className="text-sm text-gray-700">{submissionCount}</span>
        </div>

        {/* Divider */}
        <div className="h-14 w-px bg-[#F8A60A] mx-4"></div>

        <div className="flex flex-col">
          <span className="text-sm text-gray-500">Graded</span>
          <span className="text-sm text-gray-700">{gradedCount}</span>
        </div>

        {/* Divider */}
        <div className="h-14 w-px bg-[#F8A60A] mx-4"></div>

        <Popover>
          <PopoverTrigger>
            <More className="rotate-90" color="#566676" size={20} />
          </PopoverTrigger>
          <PopoverContent className="sm:w-[300px] space-y-4">
            {/* <Button
              // onClick={() => setOpen(true)}
              className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-grey-500"
            >
              Duplicate
            </Button> */}
            {/* <Button
              // onClick={() => setOpen(true)}
              className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-grey-500"
            >
              Reopen Assignment
            </Button> */}
            <Button
  onClick={() => handleViewSubmission(assessmentId||"")}
              className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 hover:text-grey-500 text-base bg-transparent text-grey-500"
            >
              View Submissions
            </Button>
            {/* <Button
              // onClick={() => setOpen(true)}
              className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-grey-500"
            >
              Download Submissions
            </Button> */}

            {/* <SendReminder>
              <Button
                // onClick={() => setOpen(true)}
                className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-grey-500"
              >
                Send Reminder
              </Button>
            </SendReminder> */}
            <Button
              // onClick={() => setOpen(true)}
              className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 hover:text-grey-500   text-base bg-transparent text-grey-500"
            >
              Delete
            </Button>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default PastAssignmentCard;
