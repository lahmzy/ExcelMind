import { Button } from "@/components/ui/button";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import React from "react";
import { utils, write } from "xlsx";

const StudentsUploadTemplates = () => {
  const { classesWithArms, isLoading } = useClassWithArms();
  const schoolGrades = classesWithArms?.map((item) => item.armTitle);
  const generateStudentTemplate = () => {
    // Create a new workbook
    const wb = utils.book_new();

    // Create main data worksheet
    const wsData = utils.aoa_to_sheet([
      ["fullName", "email", "classLevelId", "admissionNumber", "parentEmail", "parentFullName", "parentPhone"],
      ["", "", "", "", "", "", ""], // Empty row for example
    ]);

    // Set column widths
    wsData["!cols"] = [
      { width: 20 }, // fullName
      { width: 20 }, // email
      { width: 15 }, // class
      { width: 15 }, // admissionNumber
      { width: 20 }, // parentEmail
      { width: 15 }, // parentFullName
      { width: 12 }, // parentPhone
    ];

    // Get the range of cells in the contact number column (F column)
    // Check if !ref exists before decoding range
    if (wsData["!ref"]) {
      const range = utils.decode_range(wsData["!ref"]);
      for (let row = range.s.r + 1; row <= range.e.r; row++) {
        // Start from row 1 (after header)
        const cellAddress = utils.encode_cell({ r: row, c: 6 }); // Column G (index 6)
        if (!wsData[cellAddress]) wsData[cellAddress] = { t: "s", v: "" }; // If cell doesn't exist, create it
        wsData[cellAddress].z = "@"; // Format as text
      }
    } else {
      // If no range is defined, at least format the first few rows
      for (let row = 1; row < 100; row++) {
        const cellAddress = utils.encode_cell({ r: row, c: 5 });
        wsData[cellAddress] = { t: "s", v: "", z: "@" };
      }
    }

    // Add data validation for Grade column (B2:B1000)
    if (!wsData["!dataValidations"]) wsData["!dataValidations"] = [];

    wsData["!dataValidations"].push({
      sqref: "B2:B1000",
      type: "list",
      formula1: '"' + schoolGrades.join(",") + '"',
      showErrorMessage: true,
      errorTitle: "Invalid class",
      error: "Please select a grade from the dropdown list",
    });

    // Create reference sheet with allowed grades
    const wsRef = utils.aoa_to_sheet([["Allowed Class Ids"], ...schoolGrades.map((grade) => [grade])]);

    // Create instructions sheet
    const wsInstructions = utils.aoa_to_sheet([
      ["STUDENT DATA TEMPLATE INSTRUCTIONS"],
      [""],
      ["COLUMN GUIDELINES:"],
      ["1. Full Name: Enter the student's complete name"],
      ["2. Email: Enter the student's email address"],
      ["3. Class Level ID: Enter the class level ID the student is assigned to"],
      ["   Note: Only use the class level IDs exactly as they appear in the Reference sheet"],
      ["4. Admission Number: Enter the student's unique admission number"],
      ["5. Parent Email: Enter the email address of the student's parent or guardian"],
      ["6. Parent Full Name: Enter the full name of the student's parent or guardian"],
      ["7. Parent Phone: Enter the phone number of the student's parent or guardian"],
      [""],
      ["IMPORTANT NOTES:"],
      ["• Use consistent formatting and naming for class levels as listed in the Reference sheet"],
      ["• Ensure all required fields are filled out accurately"],
      ["• The Reference sheet contains all valid class level IDs for consistency"],
    ]);

    // Add worksheets to workbook
    utils.book_append_sheet(wb, wsData, "Student Data");
    utils.book_append_sheet(wb, wsRef, "Reference");
    utils.book_append_sheet(wb, wsInstructions, "Instructions");

    // Generate the Excel file
    const excelBuffer = write(wb, { bookType: "xlsx", type: "array" });

    // Convert array buffer to blob
    const blob = new Blob([excelBuffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });

    // Create download link
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "student_data_template.xlsx");

    // Append to body, click, and clean up
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };
  return (
    <Button onClick={generateStudentTemplate} type="button" variant="link" className="p-0 text-xs text-grey-500">
      Download template
    </Button>
  );
};

export default StudentsUploadTemplates;
