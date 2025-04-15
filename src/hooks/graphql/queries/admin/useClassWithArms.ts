import { useMemo } from "react";
import { useClassLevels } from "./useClassLevels";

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

  return { classesWithArms, isLoading, classLevels, refetch };
};

export default useClassWithArms;
