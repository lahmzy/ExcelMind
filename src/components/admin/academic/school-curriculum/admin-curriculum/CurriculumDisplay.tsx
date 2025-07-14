import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import {
  AdminGetCurriculumResponse,
  CurriculumType,
} from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculum";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { ApolloQueryResult, OperationVariables } from "@apollo/client";
import { Book, Information } from "iconsax-react";
import Link from "next/link";
import { FC } from "react";
import CurriculumDisplayCard from "./CurriculumDisplayCard";

interface CurriculumDisplayFilterOptions {
  filterOptions: {
    class?: string;
  };
  handleFilterOptions: (name: "class", value: string) => void;
  curriculums: CurriculumType[];
  refetch: (variables?: Partial<OperationVariables> | undefined) => Promise<ApolloQueryResult<AdminGetCurriculumResponse>>;
}

const CurriculumDisplay: FC<CurriculumDisplayFilterOptions> = ({ filterOptions, handleFilterOptions, curriculums, refetch }) => {
  const { classLevels } = useClassWithArms();

  const transformedLevels = classLevels?.map((item) => ({
    value: item?.id,
    label: `${item?.className}`,
  }));

  return (
    <div className="">
      <header className="flex justify-end">
        <Link href="/admin/academic/school-curriculum/add-curriculum">
          <Button className="flex items-center bg-primary-blue-300 text-background h-[39px] px-4 py-[10px]">
            <Book size={16} color="#fff" />
            <span>Add New Curriculum</span>
          </Button>
        </Link>
      </header>
      <div className="flex items-center gap-3 p-3 rounded-[5px] bg-[#CFE5FC] mt-3">
        <Information size={16} color="#094989" />
        <p className="text-sm font-medium">
          Teachers have provided feedback on your uploaded curriculum. Review their comments to ensure alignment and make
          necessary adjustments.
        </p>
      </div>
      <main className="flex flex-col gap-4 mt-4">
        <div className="flex">
          <CustomSelect
            value={filterOptions?.class}
            name="class"
            options={[{ label: "All", value: "" }, ...transformedLevels]}
            label="Class:"
            onChange={(e) => handleFilterOptions("class", e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {curriculums?.map((item) => (
            <CurriculumDisplayCard
              id={item?.id}
              key={item?.id}
              description={item?.subject?.subjectName || ""}
              title={item?.title || ""}
              content={item?.description || ""}
              uploadedDate={item?.created_at}
              fileType={item.fileType || item?.resources?.[0]?.fileType || ""}
              refetch={refetch}
              resources={item.resources || []}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default CurriculumDisplay;
