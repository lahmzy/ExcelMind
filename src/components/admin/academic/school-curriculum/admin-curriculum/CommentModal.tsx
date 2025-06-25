import { Button } from "@/components/ui/button";
import { AttachSquare } from "iconsax-react";
import { X as CloseIcon } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import { FC, useState } from "react";
import jacob from "../../../../../../public/images/jacobJones.png";
import useFileUpload from "@/hooks/useFileUpload";
import { ADMIN_ADD_COMMENTS_TO_CURRICULUM } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";
import { useMutation } from "@apollo/client"
import { toast } from "sonner";
import moment from "moment";

interface CommentModalProps {
  title: string;
  avatarUrl: string | StaticImageData;
  commentDate: string;
  name: string;
  comment: string;
  curriculumId:string
}

const CommentModal: FC<CommentModalProps> = ({ title, avatarUrl, commentDate, name, comment,curriculumId }) => {
  const [feedback, setFeedback] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const {initiateFileUpload} = useFileUpload()

  const [addComment, { loading }] = useMutation(ADMIN_ADD_COMMENTS_TO_CURRICULUM, {
      onCompleted: (data) => {
        toast.success(data?.admin_addCommentToCurriculum.message);
        window.location.reload();
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    const uploadedUrl = await initiateFileUpload(selected);
    if (uploadedUrl) {
      setFileUrl(uploadedUrl);
    }
  };

  const removeFile = () => {
    setFile(null);
    setFileUrl(null);
  };

 const handleAddComment = async () => {

    await addComment({
      variables: {
        curriculumId,
        comment:feedback,
        attachments: fileUrl ? [fileUrl] : []
      },
    });
  };


  return (
    <div className="bg-background rounded-[10px] py-[30px] px-6 flex flex-col gap-4">
      <h1 className="text-em-black font-bold text-lg">{`Teacher Comment on "${title}" `}</h1>
      <main className="p-[18.46px] bg-[#FBFCFE] mt-2">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src={avatarUrl || jacob} alt="avatarr image" width={24} height={24} className="size-6" />
            <h2 className="text-sm font-bold text-em-black">{name}</h2>
          </div>
          <span className="inline-block text-grey-500 text-xs">{moment(commentDate).format("YYYY-MM-DD")}</span>
        </header>
        <p className="text-grey-500 text-sm font-medium mt-3">{comment}</p>
        <section className="flex flex-col mt-4">
          <div className="border border-grey-300 px-4 py-3 h-[88px] flex flex-col justify-between rounded-[10px]">
            <input placeholder="Send a reply" onChange={(e) => setFeedback(e.target.value)} className="inline-block w-full font-medium text-grey-500 rounded-sm outline-none border-none" />
            <div className={`flex items-center ${file ? "justify-between" : "justify-end"}`}>
              {file ? (
                <div className="flex items-center gap-2 bg-[#F2F5F8] rounded-[2px] px-3 py-[10px]">
                  <p className="text-sm font-medium text-em-black truncate max-w-xs">{file.name}</p>
                  <button onClick={removeFile} type="button">
                    <CloseIcon size={12} />
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer">
                  <input type="file" hidden onChange={handleFileChange} />
                  <AttachSquare color="#107FEF" size={20} />
                </label>
              )}
            </div>
          </div>
          <Button onClick={handleAddComment} className="ml-auto mt-4  bg-primary-blue-300 self-end">{loading ? "sending comments..." : "Reply" }</Button>
        </section>
      </main>
    </div>
  );
};

export default CommentModal;
