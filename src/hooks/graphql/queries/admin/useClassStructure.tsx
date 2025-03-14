import { gql, useQuery } from "@apollo/client";

interface ClassArm {
  id: string;
  classArmName: string;
}

export interface ClassLevel {
  classArms: ClassArm[];
  className: string;
  id: string;
}

interface ClassStructureResponse {
  data: {
    classLevels: ClassLevel[];
    id: string;
    structureType: "CRE" | "JSS" | "KG" | "NUR" | "PRY" | "SSS";
  }[];
  message: string;
  status: string;
}

interface GetClassStructuresResponse {
  getClassStructures: ClassStructureResponse;
}

export const GET_CLASS_STRUCTURES = gql`
  query GetClassStructures($getClassStructuresId: String) {
    getClassStructures(id: $getClassStructuresId) {
      data {
        classLevels {
          classArms {
            id
            classArmName
          }
          className
          id
        }
        id
        structureType
      }
      message
      status
    }
  }
`;

export function useClassStructure(structureId?: string) {
  const { data, loading, error, refetch } = useQuery<GetClassStructuresResponse>(GET_CLASS_STRUCTURES, {
    variables: { getClassStructuresId: structureId || "" },
  });

  return {
    data: data?.getClassStructures.data ?? [],
    message: data?.getClassStructures.message,
    status: data?.getClassStructures.status,
    isLoading: loading,
    error,
    refetch,
  };
}
