import { useMemo } from "react";
import { ClassLevel, useClassLevels } from "./useClassLevels";

const useClassWithArms = () => {
  const { classLevels, isLoading, refetch } = useClassLevels();

  const classesWithArms = useMemo(() => {
    return (
      classLevels?.flatMap(
        (item) =>
          item.classArms?.map((arm) => ({
            armTitle: `${item.className ?? ""} - ${arm.classArmName ?? ""}`,
            armId: arm?.id ?? "",
            classId: item?.id ?? "",
            className: item?.className ?? "",
          })) || [],
      ) || []
    );
  }, [classLevels?.length]);

  return { classesWithArms, isLoading, refetch };
};

export default useClassWithArms;
