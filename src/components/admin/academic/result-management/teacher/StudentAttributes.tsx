import React, { FC, useEffect, useState } from "react";
import RatingIndices from "./RatingIndices";
import RatingsTable from "./RatingsTable";
import { TEACHER_UPDATE_STUDENT_ASSESSMENT_RESULT } from "@/hooks/graphql/mutations/teacher/result-management/mutation";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import useTermSession from "@/store/attendance-store";


interface StudentAttributesProps{
  classLevelId:string
  studentId:string
}

const StudentAttributes:FC<StudentAttributesProps> = ({classLevelId,studentId}) => {
  const affectiveSubcategories = ["Honesty", "Attentiveness", "Neatness", "Politeness", "Obedience"];

  const psychomotorSubcategories = ["Handling of Tools", "Drawing/Painting", "Handwriting", "Public Speaking", "Sport/Games"];

  const {term} = useTermSession()

  const [affectiveRatings, setAffectiveRatings] = useState<Record<string, number | null>>({
    Honesty: null,
    Attentiveness: null,
    Neatness: null,
    Politeness: null,
    Obedience: null,
  });

  const [psychomotorRatings, setPsychomotorRatings] = useState<Record<string, number | null>>({
    "Handling of Tools": null,
    "Drawing/Painting": null,
    Handwriting: null,
    "Public Speaking": null,
    "Sport/Games": null,
  });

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
    updateStudentBehaviour({
          variables: {
            input:{
              behavioralAttributs:affectiveRatings,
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
