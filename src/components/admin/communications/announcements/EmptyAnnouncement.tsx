import { Card, CardContent } from "@/components/ui/card";
import React from "react";

const EmptyAnnouncement = () => {
  return (
    <Card className="shadow-md border border-[#f2f5f8]">
      <CardContent className="py-[50px]">
        <div className="py-4 flex flex-col justify-center items-center space-y-2">
          <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M3.83008 9.99784V13.9978C3.83008 15.9978 4.83008 16.9978 6.83008 16.9978H8.26008C8.63008 16.9978 9.00008 17.1078 9.32008 17.2978L12.2401 19.1278C14.7601 20.7078 16.8301 19.5578 16.8301 16.5878V7.40784C16.8301 4.42784 14.7601 3.28784 12.2401 4.86784L9.32008 6.69784C9.00008 6.88784 8.63008 6.99784 8.26008 6.99784H6.83008C4.83008 6.99784 3.83008 7.99784 3.83008 9.99784Z"
              stroke="#EB6449"
              stroke-width="1.5"
            />
            <path
              d="M19.8301 8C21.6101 10.37 21.6101 13.63 19.8301 16"
              stroke="#EB6449"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <p className="text-center text-base text-grey-400 leading-[21.6px]">No Announcements Made Yet</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmptyAnnouncement;
