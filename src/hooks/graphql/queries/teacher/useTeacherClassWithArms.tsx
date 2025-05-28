import { useMemo } from "react";
import { useTeacherAssignedClass } from "./useTeacherAssignedClass";

interface TransformedArm {
  title: string; 
  classId: string;
  armTitle: string;
  armId: string;
}

const useTeacherClassWithArms = () => {
  
  const {isLoading, refetch,classTeacherFor } = useTeacherAssignedClass();

 
  const classesWithArms = useMemo<TransformedArm[]>(() => {
    if (!classTeacherFor) return [];

    return classTeacherFor.reduce((acc, currentClass) => {
      const title = currentClass.className;

     
      const arms = currentClass.classArms.map((arm) => ({
        title,
        classId: currentClass.id,
        armTitle: `${title} ${arm.classArmName}`,
        armId: arm.id,
      }));

      return [...acc, ...arms];
    }, [] as TransformedArm[]);
  }, [classTeacherFor]);


  return { classesWithArms, isLoading, refetch };
};

export default useTeacherClassWithArms;
