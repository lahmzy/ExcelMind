"use client";

import { Button } from "@/components/ui/button";
import { Edit2, MagicStar, Note } from "iconsax-react";
import React, { useState } from "react";
import VirtualClassQuiz from "./CreateQuiz"

const Quizzes = () => {
  const [createQuiz, setCreateQuiz] = useState(false);
  if (createQuiz) {
    return <VirtualClassQuiz />;
  }
  return (
    <div className="py-4 h-full  space-y-4">
      <div className="h-full grid place-items-center">
        <div className="flex flex-col max-w-[240px] mx-auto space-y-6 justify-center items-center">
          <div>
            <div className="size-12 rounded-full bg-primary-teal-100 flex items-center justify-center">
              <Note size={24} color="#24B7C9" />
            </div>
          </div>
          <div>
            <h1 className="font-medium text-base text-black text-center">Create Quiz</h1>
            <p className="text-grey-500 text-xs text-center">
              Create a quiz for your students, You can either generate one with AI or create it manually. Choose an option below.
            </p>
          </div>
          <div className="space-y-4">
            <Button
              onClick={() => setCreateQuiz(true)}
              className="w-full h-auto py-2.5 font-medium bg-transparent text-sm text-[#094989] flex gap-2 items-center justify-center border-[0.5px] border-[#094989]"
            >
              <Edit2 size={16} color="#094989" />
              Create Manually
            </Button>
            <Button className="w-full h-auto py-2.5 font-medium text-sm text-white flex gap-2 items-center justify-center bg-[#094989]">
              <MagicStar size={16} color="#FFF" />
              Generate with AI
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quizzes;
