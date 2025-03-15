import { useParents } from "@/hooks/graphql/queries/teacher/useParents";
import Image from "next/image";
import React from "react";

interface Props {
  title: string;
  value: string | number;
  image: string;
}

const data = [
  {
    id: 1,
    title: "Total Students",
    value: "40",
    image: "/icons/students.png",
  },
  {
    id: 2,
    title: "Total Staff",
    value: "35",
    image: "/icons/teachers.png",
  },
];

function Stat({ title, value, image }: Props) {
  return (
    <div className="rounded-[10px] border border-grey-100 py-5 px-6 flex justify-between items-end gap-6">
      <div className="space-y-2">
        <p className="font-medium text-sm text-black">{title}</p>
        <p className="font-bold text-2xl text-[#474653] ">{value}</p>
      </div>
      <div className="">
        <Image src={image} width={32} height={42.67} alt="user illustration" className="w-8 h-[42.67px]" />
      </div>
    </div>
  );
}

const UserStats = () => {
  const { data: result, loading } = useParents();

  return (
    <div className="grid grid-cols-3 gap-4">
      {data.map((item) => (
        <Stat key={item.id} {...item} />
      ))}
      <Stat image="/icons/parents.png" title="Total Parents" value={result.length || 0} />
    </div>
  );
};

export default UserStats;
