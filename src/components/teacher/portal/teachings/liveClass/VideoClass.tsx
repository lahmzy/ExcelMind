import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";

const VideoClass = () => {
  return (
    <div className="w-full">
      <div className="flex w-full gap-6">
        <Card className="rounded-lg min-h-[75vh] bg-white w-full flex flex-col basis-9/12 border-none">
          <CardHeader className="border-b">
            <CardTitle className=" font-bold text-lg">
              Physics <span className="text-base font-normal text-black">(56 Participants)</span>
            </CardTitle>
          </CardHeader>
                  <CardContent className="max-w-[75%]">
                      
          </CardContent>
          <CardFooter></CardFooter>
        </Card>
      </div>
      <div className="bg-white basis-3/12"></div>
    </div>
  );
};

export default VideoClass;
