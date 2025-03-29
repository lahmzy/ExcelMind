import { useMemo } from "react";
import { useTeacherAssignedClass } from "./useTeacherAssignedClass";

interface TransformedArm {
  title: string; 
  classId: string;
  armTitle: string;
  armId: string;
}

const useTeacherClassWithArms = () => {
  
  const { classArms, isLoading, refetch } = useTeacherAssignedClass();

 
  const classesWithArms = useMemo<TransformedArm[]>(() => {
    if (!classArms) return [];

    return classArms.reduce((acc, currentClass) => {
      const title = currentClass.className;

     
      const arms = currentClass.classArms.map((arm) => ({
        title,
        classId: currentClass.id,
        armTitle: `${title} ${arm.classArmName}`,
        armId: arm.id,
      }));

      return [...acc, ...arms];
    }, [] as TransformedArm[]);
  }, [classArms]);

  return { classesWithArms, isLoading, refetch };
};

export default useTeacherClassWithArms;
