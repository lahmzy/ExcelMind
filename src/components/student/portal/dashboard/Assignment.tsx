"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, useCarousel } from "@/components/ui/carousel";

import { ArrowRight2, Calendar } from "iconsax-react";
import moment from "moment";

function AssignmentCard() {
  return (
    <div className="bg-primary-teal-100 border border-primary-teal-200 rounded-[12px] p-3 w-full">
      <div className="flex gap-[6.5px] items-center mb-[13px]">
        <Calendar size={16} color="#0D4248" />
        <span className="text-xs font-medium tracking-[-2%] text-[#111A24B2]">{moment().format("Do MMM, YYYY • HH:mm A")}</span>
      </div>
      <p className="text-base text-[#111A24] font-medium tracking-[-2%]">Introduction to Bio Chemistry quiz</p>
      <div className="flex justify-end items-center mt-[29px]">
        <Button className="h-auto bg-primary-teal-300 shadow-none p-[7px]">
          <ArrowRight2 color="#fff" size={24} />
        </Button>
      </div>
    </div>
  );
}

function Header() {
  const { scrollNext, canScrollNext } = useCarousel();
  return (
    <div className="flex justify-between items-center gap-4">
      <h2 className="text-lg tracking-[-2%] text-[#111A24] ">Assignments</h2>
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
const Assignment = () => {
  return (
    <div className="space-y-[25px] w-full">
      <Carousel
        className="w-full max-w-full"
        opts={{
          align: "start",
        }}
      >
        <Header />
        <CarouselContent className="mt-[25px]">
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="">
                <AssignmentCard />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default Assignment;
