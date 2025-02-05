"use server";

export async function signup(formData: FormData) {
  const schoolName = formData.get("school");
  const email = formData.get("email");
  const country = formData.get("country");
  const state = formData.get("state");

  const requiredFields = [
    {
      field: "schoolName",
      value: schoolName,
      message: "SchoolName is required",
    },
    { field: "email", value: email, message: "Email is required" },
    { field: "country", value: country, message: "Country is required" },
    { field: "state", value: state, message: "State is required" },
  ];

  for (const { field, value, message } of requiredFields) {
    if (!value) {
      return {
        success: false,
        error: { field, message },
      };
    }
  }
}
