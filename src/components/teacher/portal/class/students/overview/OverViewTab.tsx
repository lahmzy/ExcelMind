import React from "react";
import BasicInfo from "./BasicInfo";
import ClassAndYear from "./ClassAndYear";

const OverViewTab = () => {
  return (
    <div className="flex flex-col gap-4">
      <BasicInfo />
      <ClassAndYear />
      <footer className="flex flex-col gap-2">
        <h3 className="text-grey-400 text-lg font-medium">Write a remark</h3>
        <textarea
          rows={4}
          className="p-4 h-[93px] text-em-black font-medium border border-grey-200 rounded-[5px]"
          placeholder="Excellent participation in class discussions"
        />
      </footer>
    </div>
  );
};

export default OverViewTab;
