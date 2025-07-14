import ControlledModal from "@/components/modal/ControlledModal";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CurriculumType } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculum";
import { Document, More } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import { FC, useState } from "react";
import devon from "../../../../../../public/images/jacobJones.png";
import ApproveCurriculum from "./ApproveCurriculum";
import NoTeacherCurriculum from "./NoTeacherCurriculum";
import RejectCurriculum from "./RejectCurriculum";
import ViewCurriculum from "./ViewCurriculum";

interface TeacherCurriculumTableProps {
  handleOpenModal: (
    modal: "viewCurriculum" | "approveCurriculum" | "rejectCurriculum" | "requestCurriculum",
    state: boolean,
  ) => void;
  curriculums: CurriculumType[];
  modals: {
    viewCurriculum: boolean;
    approveCurriculum: boolean;
    rejectCurriculum: boolean;
    requestCurriculum: boolean;
  };
  isLoading: boolean;
}

const headers = ["Curriculum Title", "Subject", "Uploaded By (Teacher)", "Uploaded Date", "File", "Status"];

const TeacherCurriculumTable: FC<TeacherCurriculumTableProps> = ({ curriculums, handleOpenModal, modals, isLoading }) => {
  const [curriculumId, setCurrentCurriculumId] = useState("");

  const [selected, setSelected] = useState<CurriculumType | null>(null);

  const onAction = (type: "viewCurriculum" | "approveCurriculum" | "rejectCurriculum", curriculum: CurriculumType) => {
    setSelected(curriculum);
    handleOpenModal(type, true);
  };

  const selectedSubjectFile = selected?.resources?.find((item) => item.type === "FILE");
  const selectedSubjectLink = selected?.resources?.find((item) => item.type === "LINK");
  return (
    <div className="border-x border-x-grey-200 rounded-t-xl border-b border-b-grey-200">
      {!curriculums?.length ? (
        <NoTeacherCurriculum headers={headers} isLoading={isLoading} />
      ) : (
        <Table className="rounded-lg  border-b border-b-grey-200">
          <TableHeader className="bg-grey-200">
            <TableRow>
              {headers.map((item, index) => (
                <TableHead className="text-grey-500 font-medium text-sm leading-[18.9px] first:rounded-tl-xl py-6" key={index}>
                  {item}
                </TableHead>
              ))}
              <TableHead className="rounded-tr-xl"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {curriculums?.map((item, index) => {
              const isFileResource = item.resources?.find((resource) => resource.type === "FILE");
              return (
                <TableRow onClick={() => setCurrentCurriculumId(item?.id)} key={item?.id} className="items-center  ">
                  <TableCell className="text-sm font-medium text-em-black py-4 ">{item?.title}</TableCell>
                  <TableCell className="text-sm font-medium text-em-black">{item?.subject?.subjectName}</TableCell>
                  <TableCell className="flex flex-wrap items-center gap-3 ">
                    <Image
                      src={item?.createdBy?.avatarUrl || devon}
                      alt={"student name"}
                      width={24}
                      height={24}
                      className="rounded-full size-6"
                    />
                    <p className="font-bold text-em-black text-sm">{item.createdBy?.fullName || item.createdBy?.email}</p>
                  </TableCell>
                  <TableCell className="text-sm min-w-[140px] font-medium text-em-black">
                    {moment(item?.created_at).format("DD-MM-YYYY")}
                  </TableCell>
                  <TableCell className="text-sm font-medium text-[#107fef]">
                    {isFileResource ? (
                      <a className="inline-block self-start" href={isFileResource?.url} target="_blank" rel="noopener noreferrer">
                        <p className="flex flex-wrap items-center gap-1">
                          <Document size={12} color="#107FEF" />
                          <span>{isFileResource?.fileName || ""}</span>
                        </p>
                      </a>
                    ) : (
                      <span className="text-black text-xs">N/A</span>
                    )}
                  </TableCell>
                  <TableCell className="">
                    <span
                      className={`min-h-[27px] text-center w-[72px] py-1 rounded-md inline-block capitalize font-medium text-sm ${
                        item.status === "approved"
                          ? "bg-[#4BB54326] text-success-green px-2"
                          : item.status === "pending"
                            ? "text-em-black bg-transparent"
                            : "bg-[#DB4A3526] text-error-red px-2"
                      }`}
                    >
                      {item.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-primary-blue-200 font-bold">
                    <Popover>
                      <PopoverTrigger>
                        <More className="transform rotate-90" size={20} color="#292D32" />
                      </PopoverTrigger>
                      <PopoverContent className="sm:w-[300px] space-y-4">
                        <Button
                          onClick={() => onAction("viewCurriculum", item)}
                          className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-em-black"
                        >
                          View Curriculum
                        </Button>

                        {item.status !== "approved" && (
                          <Button
                            onClick={() => handleOpenModal("approveCurriculum", true)}
                            className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-em-black"
                          >
                            Approve Curriculum
                          </Button>
                        )}
                        {item.status !== "rejected" && (
                          <Button
                            onClick={() => handleOpenModal("rejectCurriculum", true)}
                            className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-em-black"
                          >
                            Reject Curriculum
                          </Button>
                        )}
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}

      <ControlledModal
        className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll"
        open={modals.viewCurriculum}
        handleOpen={(state) => handleOpenModal("viewCurriculum", state)}
        content={
          selected && (
            <ViewCurriculum
              {...{
                curriculumSubject: selected.subject?.subjectName || "",
                curriculumDescription: selected.description || "",
                teacherName: selected.createdBy?.fullName || "",
                uploadDate: selected.created_at,
                avatarUrl: selected.createdBy?.avatarUrl || "",
                curriculumId: selected.id,
                fileLink: selectedSubjectFile?.url || "",
                handleOpenModal: handleOpenModal,
                fileSize: selectedSubjectFile?.fileSize || 0,
              }}
            />
          )
        }
      />

      <ControlledModal
        open={modals.approveCurriculum}
        handleOpen={(state) => handleOpenModal("approveCurriculum", state)}
        content={<ApproveCurriculum curriculumId={curriculumId} handleOpenModal={handleOpenModal} />}
      />
      <ControlledModal
        open={modals.rejectCurriculum}
        handleOpen={(state) => handleOpenModal("rejectCurriculum", state)}
        content={<RejectCurriculum curriculumId={curriculumId} handleOpenModal={handleOpenModal} />}
      />
    </div>
  );
};

export default TeacherCurriculumTable;
