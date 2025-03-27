import { useMemo } from "react";
import { useTeacherAssignedClass } from "./useTeacherAssignedClass";

interface TransformedArm {
  title: string; // e.g. "JSS1"
  classId: string; // e.g. "1"
  armTitle: string; // e.g. "JSS1 A"
  armId: string; // e.g. "101"
}

const useTeacherClassWithArms = () => {
  // Fetch the teacher's assigned classes from the backend
  const { classArms, isLoading,refetch } = useTeacherAssignedClass();

  // Transform the data into an array of objects with "A", "B", "C" in place of the original arm name
  const classesWithArms = useMemo<TransformedArm[]>(() => {
    if (!classArms) return [];

    return classArms.reduce((acc, currentClass) => {
      const title = currentClass.className;

   
      const arms = currentClass.classArms.map((arm, index) => {
        
        const letter = String.fromCharCode(65 + index); 

        return {
          title, 
          classId: currentClass.id,
          armTitle: `${title} ${letter}`, 
          armId: arm.id,
        };
      });

      return [...acc, ...arms];
    }, [] as TransformedArm[]);
  }, [classArms]);

  return { classesWithArms, isLoading,refetch };
};

export default useTeacherClassWithArms;
