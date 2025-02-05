import { gql } from "@apollo/client";

export const ADD_STUDENTS = gql`
    mutation AddStudent($createStudentsInput: CreateStudentsInput!){
        createStudents(createStudentsInput: $createStudentsInput) {
            data {
                
            }
        }
    }

`;
