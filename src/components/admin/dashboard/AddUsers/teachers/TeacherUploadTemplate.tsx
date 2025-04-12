import { Button } from "@/components/ui/button";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { Loader2 } from "lucide-react";
import { useMemo } from "react";
import { utils, write } from "xlsx";

const TeacherUploadTemplate = () => {
  const { classLevels, isLoading } = useClassLevels();

  const formattedClasses = useMemo(() => {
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

  const topLevelClass = classLevels?.flatMap((cls) => cls.className);

  const { data, isLoading: isSubjectsLoading } = useSchoolSubjects();

  const grades = formattedClasses?.flatMap((item) => item.armTitle);
  const subjects = data?.flatMap((item) => item.subjectName) || [];

  const generateTeacherTemplate = () => {
    // Create a new workbook
    const wb = utils.book_new();

    // Create teacher data worksheet
    const wsData = utils.aoa_to_sheet([
      ["Full Name", "Email", "Assigned Classes", "Subjects", "Class Teacher For", "Can Enroll (Yes/No)"],
      ["", "", "", "", "", ""], // Empty sample row
    ]);

    // Set column widths
    wsData["!cols"] = [
      { width: 20 }, // Full Name
      { width: 25 }, // Email
      { width: 30 }, // Assigned Classes
      { width: 30 }, // Subjects
      { width: 20 }, // Class Teacher For
      { width: 15 }, // Can Enroll
    ];

    // Create reference sheet for dropdown items
    const wsRef = utils.aoa_to_sheet([
      ["Class Teacher For", "Subjects", "Subject Class", "Yes/No Options"],
      ...Array(Math.max(grades.length, subjects.length, topLevelClass.length, 2))
        .fill(0)
        .map((_, i) => [grades[i] || "", subjects[i] || "", topLevelClass[i] || "", i === 0 ? "Yes" : i === 1 ? "No" : ""]),
    ]);

    // Create instructions sheet
    const wsInstructions = utils.aoa_to_sheet([
      ["TEACHER DATA TEMPLATE INSTRUCTIONS"],
      [""],
      ["COLUMN GUIDELINES:"],
      ["1. Full Name: Enter the teacher's complete name"],
      ["2. Email: Enter the teacher's email address"],
      ["3. Assigned Classes: Enter all classes the teacher is assigned to, separated by commas"],
      ['   Example: "Grade 4, Grade 5"'],
      ["   Note: Only use the subject class names exactly as they appear in the Reference sheet"],
      [""],
      ["4. Subjects: Enter all subjects taught by the teacher, with class associations where applicable"],
      ["   Format: <Subject>(<Class>), <Subject>(<Class>), etc."],
      ['   Example: "English(Grade 4), Literature(Grade 4), English(Grade 5)"'],
      ["   Note: If a teacher teaches a subject across all their assigned classes, you can simply list the subject"],
      ['   Example: "Mathematics" (implies the teacher teaches Mathematics in all their assigned classes)'],
      [""],
      ['5. Can Enroll: Select "Yes" or "No" to indicate if the teacher can enroll students'],
      [""],
      ["6. Class Teacher For: If the teacher is a class teacher, enter the class name"],
      ['   Example: "Grade 5 - A"'],
      ["   Note: Leave blank if the teacher is not a class teacher"],
      [""],
      ["IMPORTANT NOTES:"],
      ["• Use consistent formatting and naming for classes and subjects as listed in the Reference sheet"],
      ["• For teachers with multiple class-subject assignments, use the format shown in the examples"],
      ["• The Reference sheet contains all valid grade names and subjects for consistency"],
    ]);

    // Create example sheet
    const wsExample = utils.aoa_to_sheet([
      ["EXAMPLE ENTRIES"],
      [""],
      ["Full Name", "Email", "Assigned Classes", "Subjects", "classTeacherFor", "Can Enroll"],
      [
        "John Smith",
        "john.smith@school.edu",
        "Grade 4, Grade 5",
        "English(Grade 4), Literature(Grade 4), English(Grade 5)",
        "Yes",
        "Grade 4 - A",
      ],
      ["Mary Johnson", "mary.j@school.edu", "Grade 1, Grade 2, Grade 3", "Mathematics", "No", ""],
      ["Robert Davis", "r.davis@school.edu", "Grade 5", "Science, History", "Yes", "Grade 5 - B"],
      [""],
      ["EXPLANATIONS:"],
      [
        "1. John Smith teaches in Grades 4 and 5. In Grade 4, he teaches both English and Literature, but in Grade 5, he only teaches English.",
      ],
      ["   He can enroll students and is the class teacher for Grade 4 - A."],
      [""],
      ["2. Mary Johnson teaches Mathematics in Grades 1, 2, and 3. Since no specific class is indicated for Mathematics,"],
      [
        "   it means she teaches this subject in all her assigned classes. She cannot enroll students and is not a class teacher.",
      ],
      [""],
      ["3. Robert Davis teaches in Grade 5 only. He teaches both Science and History in this grade."],
      ["   He can enroll students and is the class teacher for Grade 5 - A."],
    ]);

    // Add worksheets to workbook
    utils.book_append_sheet(wb, wsData, "Teacher Data");
    utils.book_append_sheet(wb, wsRef, "Reference");
    utils.book_append_sheet(wb, wsInstructions, "Instructions");
    utils.book_append_sheet(wb, wsExample, "Examples");

    // Add data validation for Can Enroll column (E2:E1000). Only paid version
    if (!wsData["!dataValidations"]) wsData["!dataValidations"] = [];
    wsData["!dataValidations"].push({
      sqref: "E2:E1000",
      type: "list",
      formula1: '"Yes,No"',
      showErrorMessage: true,
      errorTitle: "Invalid Option",
      error: "Please select either Yes or No from the dropdown list",
    });

    // Generate Excel file
    const excelBuffer = write(wb, { bookType: "xlsx", type: "array" });

    // Convert buffer to blob
    const blob = new Blob([excelBuffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });

    // Create download link
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "teacher_data_template.xlsx");

    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };
  if (isLoading || isSubjectsLoading) {
    return <Loader2 className="animate-spin" />;
  }
  return (
    <Button onClick={generateTeacherTemplate} type="button" variant="link" className="p-0 text-xs text-grey-500">
      Download template
    </Button>
  );
};

export default TeacherUploadTemplate;
