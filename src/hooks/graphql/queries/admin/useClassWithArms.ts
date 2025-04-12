import { useMemo } from "react";
import { ClassLevel, useClassLevels } from "./useClassLevels";

const useClassWithArms = () => {
  const { classLevels, isLoading,refetch } = useClassLevels();

  const classesWithArms = useMemo(() => {
    return classLevels?.reduce(
      (acc: { title: string; classId: string; armTitle: string; armId: string }[], current: ClassLevel) => {
        const title = current.className;
        const arms = current.classArms.reduce(
          (
            armAcc: { title: string; classId: string; armTitle: string; armId: string }[],
            currentArm: ClassLevel["classArms"][0],
          ) => {
            const armTitle = `${title} - ${currentArm.classArmName}`;
            return [...armAcc, { title, classId: current.id, armTitle, armId: currentArm.id }];
          },
          [],
        );

        return [...acc, ...arms];
      },
      [],
    );
  }, [classLevels]);

  return { classesWithArms, isLoading,refetch };
};

export default useClassWithArms;
