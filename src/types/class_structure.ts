type ClassArm = {
  name: string;
};

type ClassLevel = {
  className: string;
  arms: string[];
};

type ClassStructureInput = {
  structureType: string;
  classLevels: ClassLevel[];
};

export type ClassFormData = {
  classStructure: ClassStructureInput[];
};
