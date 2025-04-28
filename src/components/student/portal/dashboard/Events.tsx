"use client";

import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, useCarousel } from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { Events, useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { formatRelativeDate } from "@/lib/utils";

import { ArrowLeft2, ArrowRight2, Location } from "iconsax-react";
import moment from "moment";

function EventCard({ title, startTime, endTime, location, date, eventBannerUrl }: Events) {
  if (eventBannerUrl) {
    return (
      <div
        className=" relative rounded-[10px] min-h-[144px]"
        style={{
          backgroundImage: `url(${eventBannerUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute py-5  px-4  bottom-0 inset-0  bg-blend-multiply rounded-[10px] bg-overlay">
          <div className="flex flex-col w-fit">
            <p className="mb-2 font-medium text-base tracking-[0%] text-white">{title || ""}</p>
            <div className="mb-3">
              <p className="font-bold text-base tracking-[0%] text-white mb-1">
                {date ? formatRelativeDate(new Date(date)) : ""}
              </p>
              <p className="tracking-[0%] text-white font-bold text-xs">{`${startTime} - ${endTime}`}</p>
            </div>
            <div className="flex gap-2 items-center">
              <Location size={16} color="#fff" />
              <span className="font-medium text-xs text-white tracking-[0%]">{location || ""}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-primary-teal-100 px-4 py-5 rounded-[10px] bg-[url('/images/event_image.webp')] bg-no-repeat bg-contain bg-right">
      <div className="flex flex-col w-fit">
        <p className="mb-2 font-medium text-base tracking-[0%] text-[#020909]">{title || ""}</p>
        <div className="mb-3">
          <p className="font-bold text-base tracking-[0%] text-accent-orange-200 mb-1">
            {date ? formatRelativeDate(new Date(date)) : ""}
          </p>
          <p className="tracking-[0%] text-accent-orange-200 font-bold text-xs">{`${startTime} - ${endTime}`}</p>
        </div>
        <div className="flex gap-2 items-center">
          <Location size={16} color="#24B7C9" />
          <span className="font-medium text-xs text-grey-500 tracking-[0%]">{location || ""}</span>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const { scrollNext, canScrollNext, canScrollPrev, scrollPrev } = useCarousel();
  return (
    <div className="flex justify-between items-center gap-4 h-full">
      <h2 className="text-lg tracking-[-2%] text-[#111A24] ">Upcoming Events</h2>
      <div className="flex gap-1">
        <Button
          className="h-auto bg-transparent p-0 shadow-none hover:bg-transparent"
          disabled={!canScrollPrev}
          onClick={scrollPrev}
        >
          <ArrowLeft2 strokeWidth={10} color="#000" size={24} />
        </Button>
        <Button
          className="h-auto bg-transparent p-0 shadow-none hover:bg-transparent"
          disabled={!canScrollNext}
          onClick={scrollNext}
        >
          <ArrowRight2 strokeWidth={10} color="#000" size={24} />
        </Button>
      </div>
    </div>
  );
}
const EventsList = () => {
  const { events, loading } = useSchoolEvents();

  const data =
    events
      ?.filter((item) => {
        const startDate = moment(item.date);
        const currentDate = moment();
        console.log({
          startDate: startDate.format("DD-MM-YYYY"),
          currentDate: currentDate.format("DD-MM-YYYY"),
        });
        return currentDate.isSameOrBefore(startDate, "day");
      })
      .sort((a, b) => {
        // If dates are different, sort by date first
        if (moment(a.date).valueOf() !== moment(b.date).valueOf()) {
          return moment(a.date).valueOf() - moment(b.date).valueOf();
        }

        // If dates are the same, sort by startTime
        // Assuming startTime is in a format that can be compared, like "13:00" or "14:30"
        return a.startTime.localeCompare(b.startTime);
      }) || [];

  console.log({ data });

  if (loading) {
    return (
      <div className="w-full  bg-transparent">
        <div className="flex justify-between mb-6">
          <Skeleton className="w-[200px]  h-4 bg-slate-300" />
          <Skeleton className="w-[100px] h-4 bg-slate-300" />
        </div>
        <div className="flex gap-4">
          <div className="sm:basis-1/2">
            <Skeleton className="w-full h-32 bg-slate-300" />
          </div>
          <div className="sm:basis-1/2">
            <Skeleton className="w-full h-32 bg-slate-300" />
          </div>
        </div>
      </div>
    );
  }

  if (data?.length > 0) {
    return (
      <div className="space-y-[25px] w-full">
        <Carousel
          className="w-full max-w-full"
          opts={{
            align: "start",
          }}
        >
          <Header />
          <CarouselContent className="mt-[25px] ">
            {data?.map((item, index) => (
              <CarouselItem key={index} className=" sm:basis-1/2">
                <div className="min-h-[144px]">
                  <EventCard {...item} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    );
  }
  return null;
};

export default EventsList;
