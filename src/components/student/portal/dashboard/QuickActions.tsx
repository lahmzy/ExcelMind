"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, useCarousel } from "@/components/ui/carousel";

import { ArrowRight2, Calendar } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import { useRouter } from "next/navigation";
const actionsList = [
  {
    title: "CBT Exam",
    icon: "/icons/stu-cbt.svg",
  },
  {
    title: "Test",
    icon: "/icons/stu-test.svg",
  },
  {
    title: "Past Questions",
    icon: "/icons/stu-past-questions.svg",
  },
  {
    title: "Leader board",
    icon: "/icons/stu-leaderboard.svg",
  },
  {
    title: "Achievement",
    icon: "/icons/stu-achievement.svg",
  },
  {
    title: "Analysis",
    icon: "/icons/stu-analysis.svg",
  },
  {
    title: "School Fees",
    icon: "/icons/stu-school-fees.svg",
    href: "/student/payments",
  },
  {
    title: "Results",
    icon: "/icons/stu-results.svg",
  },
  {
    title: "Voting/Election",
    icon: "/icons/stu-voting.svg",
  },
  {
    title: "Upload Document",
    icon: "/icons/stu-upload-document.svg",
  },
];

function ActionCard({ title, icon }: { title: string; icon: string }) {
  return (
    <div className="bg-white border border-grey-200 rounded-[16.52px] px-[22.03px] py-[17.9px] shadow-sm w-full h-full ">
      <Image src={icon} width={45} height={45} alt={title + "icon"} className="size-[45px]" />
      <span className="text-base block mt-[23.41px] font-normal leading-[21.6px] tracking-[0%] text-[#111A24]">{title}</span>
    </div>
  );
}

function Header() {
  const { scrollNext, canScrollNext } = useCarousel();
  return (
    <div className="flex justify-between items-center gap-4 h-full">
      <h2 className="text-lg tracking-[-2%] text-[#111A24] ">Quick Actions</h2>
      <Button
        className="h-auto bg-transparent p-0 shadow-none hover:bg-transparent"
        disabled={!canScrollNext}
        onClick={scrollNext}
      >
        <ArrowRight2 strokeWidth={10} color="#000" size={24} />
      </Button>
    </div>
  );
}
const QuickActions = () => {
  const router = useRouter();
  return (
    <div className="space-y-[25px] w-full">
      <Carousel
        className="w-full max-w-full"
        opts={{
          align: "start",
        }}
      >
        <Header />
        <CarouselContent className=" mt-[25px] ">
          {actionsList.map((item, index) => (
            <CarouselItem
              key={index}
              className=" sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 cursor-pointer"
              onClick={() => {
                if (item.href) {
                  router.push(item.href);
                }
              }}
            >
              <div className="h-full ">
                <ActionCard {...item} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default QuickActions;
