import ControlledModal from "@/components/modal/ControlledModal";
import { CurriculumCommentType } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculum";
import { Messages } from "iconsax-react";
import React, { FC, useState } from "react";
import AvailableCommentsCard from "./AvailableCommentsCard";
import CommentModal from "./CommentModal";

interface AvailableCommentsProps {
  availableComments: CurriculumCommentType[];
  title: string;
  curriculumId: string
}

const AvailableComments: FC<AvailableCommentsProps> = ({ availableComments, title, curriculumId }) => {
  const [modals, setModals] = useState(false);

  const handleOpenModal = (state: boolean) => {
    setModals(state);
  };

  return (
    <div className="bg-background flex flex-col gap-4 px-4 py-6 rounded-[10px]">
      <header className="flex gap-2 border-b border-b-[#F2F5F8] pb-2 items-center">
        <Messages size={16} color="#302F37" />
        <h3 className="text-em-black font-medium text-sm">Available Comments</h3>
      </header>
      <main className="flex flex-col gap-4">
        {availableComments?.map((item,index) => {
          return (
            <React.Fragment  key={index}>
              <AvailableCommentsCard
                handleOpenModal={handleOpenModal}
                avatarUrl={item?.user?.avatarUrl || ""}
                name={item?.user?.fullName || ""}
                commentDate={item?.createdAt}
                comment={item?.comment || ""}
              />

              <ControlledModal
                open={modals}
                handleOpen={(state) => handleOpenModal(state)}
                content={
                  <CommentModal
                    avatarUrl={item?.user?.avatarUrl || ""}
                    name={item?.user?.fullName}
                    commentDate={item?.createdAt}
                    comment={item?.comment || ""}
                    title={title}
                    curriculumId={curriculumId}
                  />
                }
              />
            </React.Fragment>
          );
        })}
      </main>
      <footer className="mt-3 flex justify-end">
        <span className="inline-block text-primary-blue-300 font-medium text-xs"> View All Comments</span>
      </footer>
    </div>
  );
};

export default AvailableComments;
