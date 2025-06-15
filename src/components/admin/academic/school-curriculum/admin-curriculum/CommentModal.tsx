import { AttachSquare } from "iconsax-react";
import Image, { StaticImageData } from "next/image";
import { FC } from "react";
import { Button } from "@/components/ui/button";
import jacob from "../../../../../../public/images/jacobJones.png";

interface CommentModalProps {
  title: string;
  avatarUrl: string | StaticImageData;
  commentDate: string;
  name: string;
  comment: string;
}

const CommentModal: FC<CommentModalProps> = ({ title, avatarUrl, commentDate, name, comment }) => {
  return (
    <div className="bg-background rounded-[10px] py-[30px] px-6 flex flex-col gap-4">
       <h1 className="text-em-black font-bold text-lg">{`Teacher Comment on "${title}" `}</h1>
      <main className="p-[18.46px] bg-[#FBFCFE] mt-2">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src={avatarUrl || jacob} alt="avatarr image" width={24} height={24} className="size-6" />
            <h2 className="text-sm font-bold text-em-black">{name}</h2>
          </div>
          <span className="inline-block text-grey-500 text-xs">{commentDate}</span>
        </header>
        <p className="text-grey-500 text-sm font-medium mt-3">{comment}</p>
        <section className="flex flex-col mt-4">
          <div className="border border-grey-300 px-4 py-3 h-[88px] flex flex-col justify-between rounded-[10px]">
            <input placeholder="Send a reply" className="inline-block w-full outline-none border-none" />
            <p className="flex justify-end">
              <AttachSquare color="#107FEF" size={20} />
            </p>
          </div>
          <Button className="ml-auto mt-4  bg-primary-blue-300 self-end">Reply</Button>
        </section>
      </main>
    </div>
  );
};

export default CommentModal;
