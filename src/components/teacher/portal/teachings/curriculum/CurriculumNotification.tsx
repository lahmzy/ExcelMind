import { Information } from "iconsax-react";

const CurriculumNotification = () => {
  return (
    <div className="bg-bluish p-3 rounded-[8px] flex gap-3 items-center">
      <div className="min-w-5 size-5">
        <Information color="#094989" size={20} />
      </div>
      <div className="space-y-1">
        <p className="font-medium text-base text-black">New curriculum update</p>
        <p className="font-normal text-sm text-black">
          The school curriculum for Mathematics Grade 10 has been updated. Please review the changes.
        </p>
      </div>
    </div>
  );
};
export default CurriculumNotification;
