type ClassArm = {
  name: string;
};

type ClassLevel = {
  className: string;
  arms: ClassArm[];
};

type ClassStructureInput = {
  structureType: string;
  classLevels: ClassLevel[];
};

export type ClassFormData = {
  classStructure: ClassStructureInput[];
};
