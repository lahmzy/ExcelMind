import { CLASS_MATCH } from "@/lib/utils";
import { useMemo } from "react";
import { useClassLevels } from "./useClassLevels";

const useClassWithArms = () => {
  const { classLevels, isLoading, refetch } = useClassLevels();

  const classesWithArms = useMemo(() => {
    return (
      classLevels?.flatMap(
        (item) =>
          item.classArms?.map((arm) => ({
            formattedArmTitle: `${CLASS_MATCH[item.className] || item.className} - ${arm.classArmName ?? ""}`,
            armTitle: `${item.className ?? ""} - ${arm.classArmName ?? ""}`,
            armId: arm?.id ?? "",
            classId: item?.id ?? "",
            className: item?.className ?? "",
            formattedClassName: CLASS_MATCH[item?.className] || item?.className,
          })) || [],
      ) || []
    );
  }, [classLevels?.length]);

  return { classesWithArms, isLoading, classLevels, refetch };
};

export default useClassWithArms;
