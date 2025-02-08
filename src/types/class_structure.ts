type ClassArm = {
  name: string;
};

type ClassLevel = {
  className: string;
  arms: ClassArm[];
};

type ClassStructureInput = {
  structureType: "JSS" | "SSS";
  classLevels: ClassLevel[];
};

export type ClassFormData = {
  juniorSecondary: {
    className: string;
    classArms: string[];
  }[];
  secondarySchool: {
    className: string;
    classArms: string[];
  }[];
};
