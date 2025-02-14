"use client";

import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fontWeight } from "@mui/system";
import { Rank } from "iconsax-react";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";

type TableData = {
  name: string;
  class: string;
  score: string;
  position: string;
  profileImage: string;
};

const data = [
  {
    name: "Joshua Adamson",
    class: "JSS 1 GOLD",
    score: "95",
    position: "1st",
    profileImage: "/images/user.png",
  },
];

const columns: TableColumn<TableData>[] = [
  {
    name: "Student",
    cell: (row: TableData) => (
      <div className="flex items-center gap-3">
        <Image src={row.profileImage} alt="profile" width={32} height={32} className="size-8 rounded-full" />
        <div className="">
          <p className="font-medium text-sm text-black leading-[21.6px]">{row.name}</p>
          <p className="font-medium text-xs text-grey-400 leading-[16.2px]">{row.class}</p>
        </div>
      </div>
    ),
  },
  {
    name: "Overall Score",
    cell: (row: TableData) => <p>{row.score}%</p>,
  },
  {
    name: "Overall Score",
    cell: (row: TableData) => (
      <div className="flex gap-[5px]">
        <Image src="/icons/trophy.png" width={18} height={18} className="size-[18px]" alt="trophy" />
        <span className="font-bold text-sm text-black">{row.position}</span>
        <Image src="/icons/trophy.png" width={18} height={18} className="size-[18px]" alt="trophy" />
      </div>
    ),
  },
];
const Leaderboard = () => {
  const isEmpty = true;
  return (
    <Card className="rounded-[10px]">
      <CardHeader className="pb-3">
        <div className="flex gap-4 mb-6">
          <Rank size={24} color="#F29E0D" />
          <CardTitle className="font-bold text-lg text-black tracking-[0%]">Leaderboard</CardTitle>
        </div>
        {!isEmpty && (
          <div className="w-fit">
            <CustomSelect label="Class" options={[{ label: "JSS1 Gold", value: "jss-1" }]} />
          </div>
        )}
      </CardHeader>
      <CardContent className="px-0">
        {isEmpty ? (
          <div className="pb-[88px] pt-[9px]">
            <div className="bg-accent-yellow-100 h-20 w-full"></div>
            <div className="mx-auto max-w-379px sm-w-full grid py-6 place-items-center">
              <Rank size={24} color="#8999A9" />
              <div className="text-center mt-4">
                <p className="font-bold text-base text-grey-500 mb-2">No Rankings Yet</p>
                <p className="font-normal text-base text-grey-400">
                  Once your students start engaging with the app, their rankings will appear here.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <Table columns={columns} data={[...data, ...data]} customStyles={customStyles} />
        )}
      </CardContent>
    </Card>
  );
};

const customStyles = {
  headRow: {
    style: {
      background: "#FBE4BB",
    },
  },

  headCells: {
    style: {
      paddingLeft: "24px",
      paddingRight: "24px",
      color: "#302F37",
      fontWeight: 500,
    },
    draggingStyle: {
      cursor: "move",
    },
  },
};

export default Leaderboard;
