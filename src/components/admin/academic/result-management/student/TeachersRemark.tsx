import Image from "next/image";
import React, { useState,useRef,useEffect,FC } from "react";
import teacherSignature from "../../../../../../public/images/teacherSignature.png";
import useTermSession from "@/store/attendance-store";
import { toast } from "sonner";
import { TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT } from "@/hooks/graphql/mutations/teacher/result-management/mutation";
import { useMutation } from "@apollo/client";
import { useCallback } from "react";


interface TeacherRemarkProp{
  disabled: boolean
  initialRemark?: string
  teacherSignatureUrl?:string
}


const TeachersRemark:FC<TeacherRemarkProp> = ({disabled,initialRemark,teacherSignatureUrl}) => {

  const [teacherRemark,setTeacherRemark] = useState(initialRemark)

  const {term} = useTermSession()

  //  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  //  const [updateTeacherRemark, { loading }] = useMutation(TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT, {
  //   onCompleted: (data) => {
  //     toast.success(data.teacher_updateStudentAssessmentResult.message);
  //   },
  //   onError: (error) => {
  //     toast.error(error.message);
  //   },
  // });

  // const handleUpdateTeacherRemark = useCallback(async () => {
  //   updateTeacherRemark({
  //     variables: {
  //       input: {
  //         classLevelId: "1",
  //         studentId: "1",
  //         termId: term?.termId,
  //         teacherRemark: teacherRemark
  //       },
  //     },
  //   });
  // }, [updateTeacherRemark, term?.termId, teacherRemark]);

  // const handleRemarkChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
  //   setTeacherRemark(e.target.value);
    
  //   // Clear existing timeout
  //   if (timeoutRef.current) {
  //     clearTimeout(timeoutRef.current);
  //   }
    
  //   // Set new timeout
  //   timeoutRef.current = setTimeout(() => {
  //     // handleUpdateTeacherRemark();
  //   }, 1000);
  // };

  // Cleanup timeout on component unmount
  // useEffect(() => {

  //   if(initialRemark){
  //     setTeacherRemark(initialRemark)
  //   }
  //   // return () => {
  //   //   if (timeoutRef.current) {
  //   //     clearTimeout(timeoutRef.current);
  //   //   }
  //   // };
  // }, []);

   return (
    <div className="bg-background border border-grey-200 lg:w-[480px] h-[252px] rounded-lg pt-3 pb-8">
      <h3 className="border-b bg-[#FBFCFE] border-b-grey-300 text-sm font-medium text-em-black px-4 py-2">Teacher’s Remark</h3>
      <main className="px-4 flex flex-col gap-4 pt-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-grey-500">Remark</label>
          <textarea disabled={disabled} className="bg-[#FBFCFE] h-11 focus:outline-none px-3 py-[14px] rounded-[5px]" value={initialRemark} 
          // onChange={handleRemarkChange}  
          placeholder="A very well behaved" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-grey-500">Teachers Signature</label>
          <p className="px-3 py-[14px]">
            <Image className="w-[89.9px] h-[17.99px] object-cover" width={89} height={18} alt="teahcers signature" src={teacherSignatureUrl || teacherSignature} />
          </p>
        </div>
      </main>
    </div>
  );
};

export default TeachersRemark;
