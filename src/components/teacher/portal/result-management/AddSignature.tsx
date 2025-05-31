import Modal from "@/components/modal/Modal";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT } from "@/hooks/graphql/mutations/teacher/result-management/mutation";
import useTermSession from "@/store/attendance-store";
import { useMutation } from "@apollo/client";
import { PenAdd } from "iconsax-react";
import { FC, useState } from "react";
import { toast } from "sonner";
import SignatureInput from "./SignatureInput";
import SignatureUpload from "./SignatureUpload";

interface AddSignature {
  role?: "admin" | "teacher";
  classLevelId: string;
  studentId: string;
}

const AddSignature: FC<AddSignature> = ({ role, classLevelId, studentId }) => {
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  const { term } = useTermSession();

  const [updateSignature, { loading }] = useMutation(TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT, {
    onCompleted: (data) => {
      toast.success(data.teacher_updateStudentAssessmentResult.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleUseSignature = (signature: string) => {
    if (role === "admin") {
      updateSignature({
        variables: {
          input: {
            classLevelId: classLevelId,
            studentId: studentId,
            termId: term?.termId,
            adminSignatureUrl: signature,
          },
        },
      });
    } else {
      updateSignature({
        variables: {
          input: {
            classLevelId: classLevelId,
            studentId: studentId,
            termId: term?.termId,
            teacherSignatureUrl: signature,
          },
        },
      });
    }
  };

  
  const tabs = [
    {
      id: "input",
      label: "Input",
      component: <SignatureInput handleUseSignature={handleUseSignature} isLoading={loading} handleClose={handleClose} />,
    },
    {
      id: "upload",
      label: "Upload",
      component: <SignatureUpload handleUseSignature={handleUseSignature} isLoading={loading} handleClose={handleClose} />,
    },
  ];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="text-primary-blue-200 flex gap-1 items-center justify-end min-w-[50px]">
        <Badge className="flex cursor-pointer items-center hover:bg-accent gap-1 self-end bg-[#F2F5F8] rounded-[5px] px-4 py-[10px]">
          <PenAdd color="#094989" size={16} />
          <span className="text-primary-blue-300 font-medium">Add a Signature Btn</span>
        </Badge>
      </DialogTrigger>
      <DialogTitle>{""}</DialogTitle>
      <Modal
        contentProps={{
          className: "w-full lg:max-w-[1111px]",
        }}
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold">Signature</h1>
        </div>
        <div className="mt-4">
          <Tabs defaultValue="input" className="w-full">
            <TabsList className="border-b w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none py-3 my-0
                        data-[state=active]:text-blue-600 rounded-none px-4  
                        data-[state=active]:bg-transparent hover:text-blue-600 transition-colors"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="">
                <div className="">{tab.component}</div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </Modal>
    </Dialog>
  );
};

export default AddSignature;
