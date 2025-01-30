"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      text: "ExcelMind has greatly helped the students in my school succeed in their exams. I highly recommend Excelmind for all your educational needs",
      name: "Carl Sagan",
      school: "Edulyn College, Nigeria.",
      image: "/images/user.png",
    },
    {
      text: "ExcelMind is an amazing platform that has transformed the way our students learn. Highly recommended!",
      name: "Jane Doe",
      school: "Greenwood High, USA.",
      image: "/images/user.png",
    },
    {
      text: "The resources provided by ExcelMind are top-notch and have significantly improved our students' performance.",
      name: "John Smith",
      school: "Sunrise Academy, UK.",
      image: "/images/user.png",
    },
    {
      text: "The resources provided by ExcelMind are top-notch and have significantly improved our students' performance.",
      name: "Guy Patel",
      school: "Melvin Academy, Australia.",
      image: "/images/user.png",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="flex gap-4 mb-[52px] px-6 lg:px-[53px] pt-[52px] min-h-[156px] ">
        <svg width="30" height="24" viewBox="0 0 30 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M13.0019 17.0531C13.0019 21.0531 10.5523 24.0005 6.7836 24.0005C3.01493 24.0005 0 20.5268 0 14.8426C0 7.15838 4.80505 1.05312 11.4002 0.000488281V4.42154C7.72576 5.26365 5.0877 8.00049 5.0877 11.3689C5.74721 10.9479 6.59516 10.6321 7.72576 10.6321C10.6465 10.6321 13.0019 12.9479 13.0019 17.0531ZM29.8667 17.0531C29.8667 21.0531 27.3228 24.0005 23.6484 24.0005C19.7855 24.0005 16.7706 20.5268 16.7706 14.8426C16.7706 7.15838 21.6698 1.05312 28.265 0.000488281V4.42154C24.5905 5.26365 21.9525 8.00049 21.9525 11.2636C22.612 10.8426 23.4599 10.6321 24.4963 10.6321C27.417 10.6321 29.8667 12.9479 29.8667 17.0531Z"
            fill="#FAD8D1"
          />
        </svg>

        <div>
          <p className="mt-8 text-white">{testimonials[currentTestimonial].text}</p>
        </div>
      </div>
      <div className=" px-[53px] bg-opacity-25">
        <div className="">
          <div className="flex gap-4 items-center">
            <div className="size-12 rounded-full">
              <Image
                src={testimonials[currentTestimonial].image ?? ""}
                alt="user"
                width={48}
                height={48}
                className="size-12 rounded-full object-cover object-top"
              />
            </div>
            <div className="">
              <p className="mb-1 text-sm text-white">{testimonials[currentTestimonial].name}</p>
              <p className="text-sm text-white leading-[18.9px]">{testimonials[currentTestimonial].school}</p>
            </div>
          </div>
          <div className="flex gap-1 justify-end">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={cn("size-2 rounded-full bg-[#567284]", i === currentTestimonial && "bg-accent-orange-100")}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
