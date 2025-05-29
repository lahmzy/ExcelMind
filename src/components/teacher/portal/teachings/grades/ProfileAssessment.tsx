import { Button } from "@/components/ui/button";
import Image from "next/image";
import cameron from "../../../../../../public/images/cameronWwilliamson.png";

const ProfileAssessment = () => {
  return (
    <div className="rounded-[20px] py-6 px-4 bg-background overflow-y-scroll default-scroll">
      <header className="flex justify-between pb-4 border-b border-b-grey-300">
        <div className="flex gap-2 items-center">
          <Image src={cameron} alt="cameron" width={64} height={64} />
          <div className="flex flex-col gap-2">
            <h1 className="text-lg font-bold text-em-black">Cameron Williamson</h1>
            <p className="text-base font-medium text-grey-500">ANS/2019/056</p>
            <span className="inline-block tetx-em-black font-medium text-xs">Overall GPA: 150 pts</span>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <Button className="text-grey-500 min-w-[105px] bg-background hover:text-background text-xs h-10 px-2 border border-grey-500 rounded-[8px]">
            Remove Student
          </Button>
          <Button className="text-background min-w-[105px] bg-primary-blue-300 text-xs h-10 px-2 border border-grey-500 rounded-[8px]">
            Message
          </Button>
        </div>
      </header>
    </div>
  );
};

export default ProfileAssessment;
