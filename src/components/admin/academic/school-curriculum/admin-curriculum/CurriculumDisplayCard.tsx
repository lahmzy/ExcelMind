import ControlledModal from "@/components/modal/ControlledModal";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ADMIN_DELETE_CURRICULUM } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";
import {
  AdminGetCurriculumResponse,
  CurriculumResource,
} from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculum";
import { formatFileType, getFileTypeLabel } from "@/lib/utils";
import { ApolloQueryResult, OperationVariables, useMutation } from "@apollo/client";
import { More } from "iconsax-react";
import moment from "moment";
import Link from "next/link";
import { FC, useState } from "react";
import { toast } from "sonner";
import DeleteCurriculumModal from "./DeleteCurriculumModal";

interface CurriculumDisplayCardProps {
  title: string;
  description: string;
  uploadedDate: string;
  fileType: string;
  content: string;
  resources: CurriculumResource[];
  id: string;
  refetch: (variables?: Partial<OperationVariables> | undefined) => Promise<ApolloQueryResult<AdminGetCurriculumResponse>>;
}

const CurriculumDisplayCard: FC<CurriculumDisplayCardProps> = ({
  title,
  description,
  uploadedDate,
  fileType,
  content,
  id,
  refetch,
  resources,
}) => {
  const [deleteCurriculum, { loading }] = useMutation(ADMIN_DELETE_CURRICULUM, {
    onCompleted: (data) => {
      toast.success(data?.admin_deleteCurriculum?.message);
      refetch();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleDelete = async (id: string) => {
    await deleteCurriculum({
      variables: {
        curriculumId: id,
      },
    });
  };

  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = (state: boolean) => {
    setOpenModal(state);
  };

  const curriculumFileResource = resources?.find((item) => item.type === "FILE");
  const curriculumLinkResource = resources?.find((item) => item.type === "LINK");
  return (
    <div className="rounded-[12px] border p-4 max-w-[591px] flex flex-col gap-4 border-[#DBE5F0] bg-background shadow-[0px_4px_20px_rgba(219,229,240,0.4)]">
      <header className="flex justify-between">
        <div className="flex flex-col gap-3">
          <h2 className="text-base font-bold text-em-black">{title}</h2>
          <p className="text-grey-500 font-medium text-sm">{description}</p>
        </div>
        <Popover>
          <PopoverTrigger>
            <More className="transform rotate-90" size={20} color="#292D32" />
          </PopoverTrigger>
          <PopoverContent className="sm:w-[300px] flex flex-col gap-2">
            <Link href={`/admin/academic/school-curriculum/${id}`} className="w-full">
              <Button className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-em-black">
                View Curriculum
              </Button>
            </Link>

            <Link href={`/admin/academic/school-curriculum/edit/${id}`} className="w-full">
              <Button className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-em-black">
                Edit Curriculum
              </Button>
            </Link>
            <Button
              onClick={() => setOpenModal(true)}
              className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-em-black"
            >
              Delete Curriculum
            </Button>
          </PopoverContent>
        </Popover>
      </header>
      <main className="max-w-[559px] mt-1">
        <p className="text-sm font-medium text-em-black">{content}</p>
      </main>
      <footer className="border-t border-t-[#DBE5F0] pt-4 flex flex-col gap-2 mt-2">
        <div className="flex justify-between items-center">
          <span className="inline-block font-medium text-grey-500 text-sm">Upload date:</span>
          <span className="inline-block text-sm text-em-black font-medium">{moment(uploadedDate).format("YYYY-MM-DD")}</span>
        </div>

        {curriculumFileResource && (
          <div className="flex justify-between items-center">
            <span className="inline-block font-medium text-grey-500 text-sm">File </span>
            <span className="inline-block text-sm text-em-black font-medium uppercase">{formatFileType(fileType)}</span>
          </div>
        )}

        {curriculumLinkResource && (
          <div className="flex justify-between items-center">
            <span className="inline-block font-medium text-grey-500 text-sm">Type </span>
            <span className="inline-block text-sm text-em-black font-medium uppercase">LINK</span>
          </div>
        )}
      </footer>

      <ControlledModal
        hideCancel
        open={openModal}
        handleOpen={(state) => handleOpenModal(state)}
        content={
          <DeleteCurriculumModal id={id} handleOpenModal={handleOpenModal} isPending={loading} handleDelete={handleDelete} />
        }
      />
    </div>
  );
};

export default CurriculumDisplayCard;
