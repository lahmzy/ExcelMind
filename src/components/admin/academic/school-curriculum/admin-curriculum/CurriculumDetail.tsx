import { CurriculumType } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculum";
import { FC } from "react";
import { curriculumData } from "../data";
import AboutCurriculum from "./AboutCurriculum";
import AvailableComments from "./AvailableComments";
import CurriculumPreview from "./CurriculumPreview";

interface CurriculumDetailProp {
  curriculumDetail?: CurriculumType;
}

const CurriculumDetail: FC<CurriculumDetailProp> = ({ curriculumDetail }) => {
  return (
    <div className="flex gap-6 flex-row-reverse flex-wrap-reverse">
      {curriculumDetail && <CurriculumPreview value={curriculumDetail} />}
      <div className="flex flex-col gap-5 min-w-[432px]">
        {curriculumDetail && <AboutCurriculum {...curriculumDetail} />}
        {curriculumDetail?.comments?.length ? (
          <AvailableComments
            curriculumId={curriculumDetail?.id || ""}
            title={curriculumDetail?.title || ""}
            availableComments={curriculumDetail?.comments || []}
          />
        ) : null}
      </div>
    </div>
  );
};

export default CurriculumDetail;
