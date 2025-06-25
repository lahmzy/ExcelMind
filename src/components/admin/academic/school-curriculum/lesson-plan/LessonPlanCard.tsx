import ControlledModal from "@/components/modal/ControlledModal";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { humanizeEnum } from "@/lib/utils";
import { DocumentText, More, User } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import { FC, useState } from "react";
import jacob from "../../../../../../public/images/jacobJones.png";
import ApproveLessonPlan from "./ApproveLessonPlan";
import RejectLessonPlan from "./RejectLessonPlan";
import ViewLessonPlan from "./ViewLessonPlan";
<<<<<<< adminLessonPlanNew
import { AdminGetLessonPlanByFilterResponse } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanByFilter";
import type { ApolloQueryResult, OperationVariables } from "@apollo/client";

=======
import { LessonPlanSubmission } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanSubmissions";
import moment from "moment";
import { humanizeEnum } from "@/lib/utils";
>>>>>>> develop

interface LessonPlanCardProps {
  avatarUrl: string;
  teacherName: string;
  lessonPlanTitle: string;
  subject: string;
  teacherClass: string;
  state: string;
  week: number;
  uploadedOn: string;
<<<<<<< adminLessonPlanNew
  status: string;
  fileLink: string;
  lessonPlanId: string;
  fileSize: number;
  refetch: (variables?: Partial<OperationVariables> | undefined) => Promise<ApolloQueryResult<AdminGetLessonPlanByFilterResponse>>
=======
  status:string
  fileLink:string,
  lessonPlanId:string
  fileSize:number

>>>>>>> develop
}

const LessonPlanCard: FC<LessonPlanCardProps> = ({
  avatarUrl,
  teacherName,
  lessonPlanTitle,
  subject,
  state,
  week,
  uploadedOn,
  teacherClass,
  status,
  fileLink,
  lessonPlanId,
<<<<<<< adminLessonPlanNew
  fileSize,
  refetch
=======
  fileSize
>>>>>>> develop
}) => {
  const [modals, setModals] = useState({
    viewLessonPlan: false,
    approveLessonPlan: false,
    rejectLessonPlan: false,
  });

  const handleOpenModal = (modal: keyof typeof modals, state: boolean) => {
    setModals((prev) => ({
      viewLessonPlan: false,
      approveLessonPlan: false,
      rejectLessonPlan: false,
      [modal]: state,
    }));
  };

  return (
    <div className="border border-grey-300 p-4 rounded-[8px] bg-background">
      <header className="flex items-center gap-2 border-b border-b-grey-200 pb-2">
        <div className="flex gap-2 items-center">
          <User size={16} color="#566676" />
          <span className="text-grey-500 font-normal text-sm">Uploaded By</span>
        </div>
        <div className="flex items-center gap-2">
          <Image src={avatarUrl || jacob} alt="avatarr image" width={24} height={24} className="size-6" />
          <h2 className="text-sm font-bold text-em-black">{teacherName}</h2>
        </div>
      </header>
      <main className="flex flex-col gap-3 py-2">
        <section className="flex justify-between">
          <div className="flex flex-col gap-2">
            <h2>{lessonPlanTitle}</h2>
            <div className="flex gap-2 text-grey-500 items-center">
              <span>{subject}</span>
              <span className="inline-block rounded-full bg-[#566676] h-1 w-1"></span>
              <span className="inline-block">{teacherClass}</span>
            </div>
            <Button
<<<<<<< adminLessonPlanNew
              className={`rounded-[5px] max-w-[117px] font-medium h-[27px] ${state === "pending" ? "text-warning-yellow bg-[#FEEDCE]" : state === "approved" ? "text-success-green bg-[#E4F4E3]" : "text-error-red bg-[#F8DBD7]"}`}
            >
              {humanizeEnum(state)} {`${state === "pending" ? "Review" : ""}`}
=======
              className={`rounded-[5px] max-w-[117px] font-medium h-[27px] ${state === "PENDING" ? "text-warning-yellow bg-[#FEEDCE]" : state === "APPROVED" ? "text-success-green bg-[#E4F4E3]" : "text-error-red bg-#F8DBD7"}`}
            >
              {humanizeEnum(state)} {`${status === "SUBMITTED" ? "Review" : ""}`}
>>>>>>> develop
            </Button>
          </div>
          <div className="self-start">
            <Popover>
              <PopoverTrigger>
                <More className="transform rotate-90 self-start" size={16} color="#292D32" />
              </PopoverTrigger>
              <PopoverContent className="sm:w-[300px] space-y-3">
                <Button
                  onClick={() => handleOpenModal("approveLessonPlan", true)}
                  className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-em-black"
                >
                  Approve Lesson Plan
                </Button>
                <Button
                  onClick={() => handleOpenModal("rejectLessonPlan", true)}
                  className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-em-black"
                >
                  Reject Lesson Plan
                </Button>
              </PopoverContent>
            </Popover>
          </div>
        </section>
        <div className="flex justify-between items-center">
          <p className="flex items-center gap-1">
            <DocumentText color="#8999A9" size={16} />
            <span className="inline-block text-em-black font-medium text-sm">Week {week}</span>
          </p>
          <p className="text-grey-500 text-xs font-normal">Uploaded on: {moment(isNaN(Number(uploadedOn)) ? uploadedOn : Number(uploadedOn)).format("DD-MM-YYYY")}</p>
        </div>
      </main>
      <footer className="flex justify-end">
        <Button
          onClick={() => handleOpenModal("viewLessonPlan", true)}
          className="rounded-[5px] h-[31px] bg-primary-blue-300 px-2"
        >
          View Details
        </Button>
      </footer>

<<<<<<< adminLessonPlanNew
      <ControlledModal
        open={modals.approveLessonPlan}
        handleOpen={(state) => handleOpenModal("approveLessonPlan", state)}
        content={<ApproveLessonPlan refetch={refetch} lessonPlanId={lessonPlanId} handleOpenModal={handleOpenModal} />}
      />
      <ControlledModal
        open={modals.rejectLessonPlan}
        handleOpen={(state) => handleOpenModal("rejectLessonPlan", state)}
        content={<RejectLessonPlan refetch={refetch} lessonPlanId={lessonPlanId}  handleOpenModal={handleOpenModal} />}
      />
      <ControlledModal
        className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll"
        open={modals.viewLessonPlan}
        handleOpen={(state) => handleOpenModal("viewLessonPlan", state)}
        content={
          <ViewLessonPlan
            handleOpenModal={handleOpenModal}
            lessonPlanId={lessonPlanId || ""}
            fileLink={fileLink}
            avatarUrl={avatarUrl}
            curriculumSubject={subject}
            teacherName={teacherName}
            uploadDate={uploadedOn}
            fileSize={fileSize}
            curriculumDescription="Mathematics - Junior Secondary School 1"
          />
        }
      />
=======
       <ControlledModal open={modals.approveLessonPlan} handleOpen={(state) => handleOpenModal("approveLessonPlan", state)} content={<ApproveLessonPlan lessonPlanId="" />} />
       <ControlledModal open={modals.rejectLessonPlan} handleOpen={(state) => handleOpenModal("rejectLessonPlan", state)} content={<RejectLessonPlan lessonPlanId="" />} />
      <ControlledModal className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll" open={modals.viewLessonPlan} handleOpen={(state) => handleOpenModal("viewLessonPlan", state)} content={<ViewLessonPlan lessonPlanId={lessonPlanId || ""} fileLink={fileLink} avatarUrl={avatarUrl} curriculumSubject={subject} teacherName={teacherName} uploadDate={uploadedOn} fileSize={fileSize} curriculumDescription="Mathematics - Junior Secondary School 1" />} />
>>>>>>> develop
    </div>
  );
};

export default LessonPlanCard;
