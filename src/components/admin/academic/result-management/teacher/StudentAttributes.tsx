import React, { FC, useEffect, useState } from "react";
import RatingIndices from "./RatingIndices";
import RatingsTable from "./RatingsTable";
import { TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT } from "@/hooks/graphql/mutations/teacher/result-management/mutation";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import useTermSession from "@/store/attendance-store";
import useTeacherGetStudentResult from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";

interface StudentAttributesProps{
  classLevelId:string
  studentId:string
}

const StudentAttributes:FC<StudentAttributesProps> = ({classLevelId,studentId}) => {
  const affectiveSubcategories = ["Honesty", "Attentiveness", "Neatness", "Politeness", "Obedience"];

  const psychomotorSubcategories = ["Handling of Tools", "Drawing/Painting", "Handwriting", "Public Speaking", "Sport/Games"];

  const {term} = useTermSession()

  const {data: studentResult,refetch} = useTeacherGetStudentResult({termId:term.termId,studentId:studentId,classLevelId:classLevelId || "",options:{includeLeaderboard:true,leaderboardLimit:10}})
  
  const [affectiveRatings, setAffectiveRatings] = useState<Record<string, number | null>>({
    Honesty: 0,
    Attentiveness: 0,
    Neatness: 0,
    Politeness: 0,
    Obedience: 0,
  });

  console.log(studentId,classLevelId, "five")

  const [psychomotorRatings, setPsychomotorRatings] = useState<Record<string, number | null>>({
    "Handling of Tools": 0,
    "Drawing/Painting": 0,
    Handwriting: 0,
    "Public Speaking": 0,
    "Sport/Games": 0,
  });

  useEffect(() => {
  if (!studentResult) return;

  // Update affective ratings
  if (Array.isArray(studentResult.behavioralAttributes)) {
    const newAffectiveRatings: Record<string, number> = {};
    studentResult.behavioralAttributes.forEach((attr: { key: string; value: number }) => {
      newAffectiveRatings[attr.key] = attr.value;
    });
    setAffectiveRatings((prev) => ({ ...prev, ...newAffectiveRatings }));
  }

  // Update psychomotor ratings
  if (Array.isArray(studentResult.practicalAbilities)) {
    const newPsychomotorRatings: Record<string, number> = {};
    studentResult.practicalAbilities.forEach((attr: { key: string; value: number }) => {
      newPsychomotorRatings[attr.key] = attr.value;
    });
    setPsychomotorRatings((prev) => ({ ...prev, ...newPsychomotorRatings }));
  }
}, [studentResult]);

  const handleAffectiveChange = (subcategory: string, rating: number) => {
    setAffectiveRatings((prev) => ({
      ...prev,
      [subcategory]: rating,
    }));
  };

  const handlePsychomotorChange = (subcategory: string, rating: number) => {
    setPsychomotorRatings((prev) => ({
      ...prev,
      [subcategory]: rating,
    }));
  };

  const [updateStudentBehaviour, { loading }] = useMutation(TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT, {
      onCompleted: (data) => {
        toast.success(data.teacher_updateStudentAssessmentResult.message);
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });


  useEffect(()=>{

    if(!studentId||!classLevelId) return
    
    updateStudentBehaviour({
          variables: {
            input:{
              behavioralAttributes:affectiveRatings,
              practicalAbilities:psychomotorRatings,
              classLevelId:classLevelId,
              studentId:studentId,
              termId:term?.termId
            }
          },
        });   
  },[term?.termId,affectiveRatings,psychomotorRatings])

  return (
    <div className="flex items-start gap-4 mt-4">
      <RatingIndices />

      <RatingsTable
        attributeName="Affective"
        subCategories={affectiveSubcategories}
        ratings={affectiveRatings}
        onChange={handleAffectiveChange}
      />

      <RatingsTable
        attributeName="Psychomotor"
        subCategories={psychomotorSubcategories}
        ratings={psychomotorRatings}
        onChange={handlePsychomotorChange}
      />
    </div>
  );
};

export default StudentAttributes;
