import AddSignature from "@/components/teacher/portal/result-management/AddSignature";
import { TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT } from "@/hooks/graphql/mutations/teacher/result-management/mutation";
import useTermSession from "@/store/attendance-store";
import { useMutation } from "@apollo/client";
import  Image  from "next/image";
import React, { FC, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface AddRemarkProp {
  role: "admin";
  classLevelId: string;
  studentId: string;
  initialRemark?: string; // Add this to pass existing remark if any
  adminSignature?: string;
}

const AddRemark: FC<AddRemarkProp> = ({ role, classLevelId, studentId, initialRemark = "", adminSignature }) => {
  console.log(initialRemark);

  const [remark, setRemark] = useState(initialRemark);
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Update remark if initialRemark changes (e.g., after async fetch)
  useEffect(() => {
    setRemark(initialRemark);
  }, [initialRemark]);

  const [updateStudentBehaviour, { loading }] = useMutation(TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT, {
    onCompleted: (data) => {
      toast.success(data.teacher_updateStudentAssessmentResult.message);
      setIsEditing(false);
      setHasChanges(false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const { term } = useTermSession();

  // Focus textarea when entering edit mode
  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      // Move cursor to end of text
      textareaRef.current.setSelectionRange(remark.length, remark.length);
    }
  }, [isEditing, remark.length]);

  const handleRemarkChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setRemark(newValue);
    setHasChanges(newValue !== initialRemark);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setRemark(initialRemark);
    setIsEditing(false);
    setHasChanges(false);
  };

  const handleSave = async () => {
    if (!studentId || !classLevelId) return;

    await updateStudentBehaviour({
      variables: {
        input: {
          classLevelId: classLevelId,
          studentId: studentId,
          termId: term?.termId,
          adminRemarks: remark,
        },
      },
    });
  };

  // Show buttons when editing or when there are changes
  const showButtons = isEditing || hasChanges;

  return (
    <div className="grow bg-background border border-grey-200 min-h-[180px] rounded-lg pb-8">
      <h3 className="border-b bg-[#FBFCFE] border-b-grey-300 text-sm font-medium text-em-black px-4 pb-2 rounded-t-lg pt-3">
        Principals Remark
      </h3>
      <main className="px-4 py-4 flex flex-col gap-1">
        <div className="flex flex-col gap-1 relative">
          <label className="text-grey-500 text-xs font-medium">Write a remark</label>

          {/* Container for textarea and buttons */}
          <div className="relative">
            <textarea
              ref={textareaRef}
              rows={3}
              value={remark}
              onChange={handleRemarkChange}
              onFocus={() => setIsEditing(true)}
              className="border focus:outline-none h-[56px] w-full rounded-[5px] border-grey-300 px-2 py-[14px] pr-20"
              placeholder="Enter your remark here..."
            />

            {/* Edit button - show when not editing and no changes */}
            {!showButtons && remark && (
              <button
                onClick={handleEdit}
                className="absolute right-2 top-1/2 transform rounded-[8px] -translate-y-1/2 text-primary-blue-300 bg-[#EDF8FF] px-4 py-1 text-sm font-medium"
              >
                Edit
              </button>
            )}
          </div>

          {/* Action buttons - show when editing or has changes */}
          {showButtons && (
            <div className="flex gap-2 mt-2 ml-auto">
              <button
                onClick={handleCancel}
                className="px-4 py-1 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-[8px] transition-colors"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={loading || !hasChanges}
                className="px-4 py-1 text-sm font-medium text-white bg-[#094989] hover:bg-[#083d73] disabled:bg-gray-300 disabled:cursor-not-allowed rounded-[8px] transition-colors"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          )}
        </div>

        <div className="">
          <label className="text-grey-500 text-xs font-medium">Add a signature</label>
          <div className="border h-[68px] max-w-[677px] flex justify-between items-center  rounded-[5px] border-grey-300 px-2 py-[14px]">
            <AddSignature role={role} classLevelId={classLevelId} studentId={studentId} />
             <Image
            className="w-[89.9px] h-[17.99px] object-cover"
            alt="teahcers signature"
            width={90}
            height={18}
            src={adminSignature || ""}
          />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddRemark;
