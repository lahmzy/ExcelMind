import Image from "next/image";
import React from "react";

interface Props {
  title: string;
  value: string;
  id: number;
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
  {
    id: 3,
    title: "Total Parents",
    value: "21",
    image: "/icons/parents.png",
  },
];

function Stat({ title, value, id, image }: Props) {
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
  return (
    <div className="grid grid-cols-3 gap-4">
      {data.map((item) => (
        <Stat key={item.id} {...item} />
      ))}
    </div>
  );
};

export default UserStats;
