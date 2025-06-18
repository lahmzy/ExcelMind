import { Button } from "@/components/ui/button";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import React from "react";
import { utils, write } from "xlsx";

const StaffUploadTemplates = () => {
  const { classesWithArms, isLoading } = useClassWithArms();
  const schoolGrades = classesWithArms?.map((item) => item.armTitle);
  
  const generateStaffTemplate = () => {
    // Define the new CSV headers
    const headers = [
      "Full name",
      "Email", 
      "Gender",
      "DOB",
      "Marital Status",
      "Employment type",
      "Date of Employment",
      "Contact Details",
      "Home Address",
      "Department",
      "next of kin name",
      "next of kin Relationship", 
      "next of kin Contact Details",
      "Bank Name",
      "Account Name",
      "Account Number",
      "Highest Educational Level",
      "Class of Degree",
      "Institution Attended"
    ];

    // Create CSV content with headers and sample rows
    const csvContent = [
      headers.join(","), // Header row
      // Add a few sample rows with example data (optional)
      '"John Doe","john.doe@email.com","Male","1990-01-15","Single","Full-time","2024-01-01","08012345678","123 Main St, City","IT Department","Jane Doe","Sister","08087654321","First Bank","John Doe","1234567890","Bachelor\'s Degree","Second Class Upper","University of Lagos"',
      // Empty row for users to fill
      '"",,,,,,,,,,,,,,,,,,',
    ].join("\n");

    // Create and download the CSV file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "staff_data_template.csv");

    // Append to body, click, and clean up
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <Button onClick={generateStaffTemplate} type="button" variant="link" className="p-0 text-xs text-grey-500">
      Download template
    </Button>
  );
};

export default StaffUploadTemplates;
