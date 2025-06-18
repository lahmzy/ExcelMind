import { curriculumData } from "../data";
import AboutCurriculum from "./AboutCurriculum";
import AvailableComments from "./AvailableComments";
import CurriculumPreview from "./CurriculumPreview";

const CurriculumDetail = () => {
  return (
    <div className="flex gap-6 flex-row-reverse">
      <CurriculumPreview sections={curriculumData} />;
      <div className="flex flex-col gap-5">
        <AboutCurriculum
          uploadedDate="25-06-2025"
          fileType="PDF"
          title="Curriculum for junior secondary school 1 First Term 2024"
          description="This curriculum outlines the key subjects and learning objectives for Junior Secondary School 1, ensuring students build a strong foundation in core subjects such as Mathematics, English, Basic Science, and Social Studies. It includes structured lesson plans, assessment criteria, and recommended teaching materials to align with national educational standards."
        />
        <AvailableComments />
      </div>
    </div>
  );
};

export default CurriculumDetail;
