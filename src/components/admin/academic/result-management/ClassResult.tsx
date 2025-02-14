import CustomRadio from "@/components/tab-like-radio-button/CustomRadio";
import ClassResultTable from "./ClassResultTable";
import Stats from "./Stats";

const ClassResult = () => {
  return (
    <div className="px-12 py-[39px] space-y-8">
      <Stats />
      <ClassResultTable />
    </div>
  );
};

export default ClassResult;
