import Image from "next/image";
import { useState } from "react";
import matrix from "../../../../../../public/images/matrix.png";
import { manualBasedAssignments } from "./gradesData";
import josh from "../../../../../../public/images/jacobJones.png"
import { ArrowLeft2 } from "iconsax-react";
import { Button } from "@/components/ui/button";


const GradeAssignmentTab = () => {
  const [assignmentDetail, setAssignmentDetail] = useState(false);

  return (
    <div>
      { assignmentDetail ?     <div className="bg-white rounded-lg w-full p-4">
          <header className="flex flex-col gap-4 border-b border-b-grey-300 pb-2">
            <p onClick={() => setAssignmentDetail(false)} className="flex items-center gap-1">
            <ArrowLeft2  color="#292D32" size={16}/>
            <span className="cursor-pointer">Back</span>
            </p>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Image src={josh} alt="alt" width={44} height={44} className="w-11 h-11 rounded-full" />
                <div className="flex flex-col gap-2">
                  <p className="text-em-black font-bold text-sm">Joshua Adamson</p>
                  <p className="text-grey-500 font-normal text-sm">Joshylola123@gmail.com</p>
                </div>
              </div>
              <Button variant="ghost" className="bg-[#E51A1A26] h-[43px] min-w-[65px] font-bold text-lg text-em-blac">10/30</Button>
            </div>
          </header>
          <main className="mt-4">
            <h3 className="font-medium">Questions</h3>
            <p>1. What is the capital of Oyo state?</p>
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div className="flex items-center gap-2">
                <span className="font-medium">a.</span> Ibadan
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">b.</span> Oluyole
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">c.</span> Bashorun
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">d.</span> Ondo
              </div>
            </div>
          </main>
        </div> : manualBasedAssignments.map((item, index) => {
        return (
          <div
            key={index}
            className="p-4 border-b flex justify-between items-center cursor-pointer"
            onClick={() => setAssignmentDetail(true)}
          >
            <div className="flex gap-2">
              <Image src={matrix} alt="matrix" className="w-8 h-8" />
              <div className="flex flex-col gap-1 whitespace-nowrap">
                <h3 className="font-medium text-em-black text-xs">{item.title}</h3>
                <p className="text-xs text-em-black font-normal">Due: {item.dueDate}</p>
              </div>
            </div>

            <p className="font-semibold">{`${item.score}/${item?.totalScore}`}</p>
          </div>
        );
      })}
    </div>
  );
};

export default GradeAssignmentTab;
