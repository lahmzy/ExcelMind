import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Clock, Note, Video } from "iconsax-react";
import { Plus } from "lucide-react";
import React from "react";

const data = [
  {
    data: [],
    startDate: "12/04/2025",
    endDate: "18/05/2025",
    lesson: "Physics",
  },
  {
    data: [],
    startDate: "12/04/2025",
    endDate: "18/05/2025",
    lesson: "Physics",
  },
  {
    data: [],
    startDate: "12/04/2025",
    endDate: "18/05/2025",
    lesson: "Physics",
  },
  {
    data: [],
    startDate: "12/04/2025",
    endDate: "18/05/2025",
    lesson: "Physics",
  },
];

const Tabs = () => {
  return (
    <Accordion type="single" collapsible className="w-full space-y-4">
      {data?.map((item, i) => <Lesson {...item} key={i} />)}
    </Accordion>
  );
};

interface LessonProp {
  startDate: string;
  endDate: string;
  lesson: string;
  data: any[];
}

function Lesson({ data, startDate, endDate, lesson }: LessonProp) {
  return (
    <AccordionItem value="item-1" className="border border-red-black bg-white px-4 py-2 rounded-[8px]">
      <AccordionTrigger>
        <div className="text-start">
          <p className="text-base text-black font-medium mb-1">Week 1 (12/02/24) - (18/02/24)</p>
          <p className="font-medium text-xs text-grey-500">Physics</p>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div>
          <div className="flex gap-4 mb-4">
            <div className="size-10 rounded-full flex items-center justify-center bg-accent-yellow-200">
              <Note size={24} color="#fff" />
            </div>
            <div className="flex-1">
              <span className="mb-2">Tuesday</span>
              <span>
                <Clock color="#DB4A35" size={16} />
                <span className="text-error-red text-xs font-medium">8:40am-9:20am</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Button className="text-white bg-white py-2 border-[0.5px] border-primary-blue-300 text-primary-blue-300">
                <Plus color="#094989" /> Add Contact
              </Button>
              <Button className="text-white py-2 bg-primary-blue-300">
                <Video className="" color="white" />
                Start Class
              </Button>
            </div>
          </div>
          {/* Class Content */}
          <div>
            <Button></Button>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
export default Tabs;
