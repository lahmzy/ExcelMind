import { gql } from "@apollo/client";

export const ADD_STUDENTS = gql`
    mutation Admin_createStudents($createStudentsInput: CreateStudentsInput!){
        admin_createStudents(createStudentsInput: $createStudentsInput) {
            data {
                
            }
        }
    }

`;
