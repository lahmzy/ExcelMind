"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import FailedModal from "@/components/admin/hr-administration/staff-records/FailedModal";
import ManualStaffDetailsModal from "@/components/admin/hr-administration/staff-records/ManualStaffDetailsModal";
import SuccessModal from "@/components/admin/hr-administration/staff-records/SuccessModal";
import Table from "@/components/datatable/Table";
import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ArrowRight, Trash } from "iconsax-react";
import { Loader2, Plus } from "lucide-react";
import { useState } from "react";
import { TableColumn } from "react-data-table-component";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  staff: z.array(
    z.object({
      accountNumber: z.string(),
      address: z.string(),
      bankName: z.string(),
      dateOfBirth: z.string(),
      educationLevel: z.string(),
      email: z.string(),
      employmentStartDate: z.string(),
      employmentType: z.string(),
      fullName: z.string(),
      gender: z.enum(["FEMALE", "MALE"]),
      institution: z.string(),
      jobRole: z.string(),
      maritalStatus: z.string(),
      phoneNumber: z.string(),
      salary: z.string(),
    }),
  ),
});

type FormType = z.infer<typeof FormSchema>;

const Page = () => {
  const [open, setOpen] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [openFailed, setOpenFailed] = useState(false);

  const loading = false;

  const form = useForm<FormType>({
    defaultValues: {
      staff: [
        {
          fullName: "",
          email: "",
          jobRole: "",
          // department: "",
        },
      ],
    },
  });

  const { append, fields, remove } = useFieldArray({
    name: "staff",
    control: form.control,
  });

  const columns: TableColumn<any>[] = [
    {
      name: "Full Name",
      cell: (row: any, index: number) => (
        <InputField placeholder="Full Name" control={form.control} name={`staff.${index}.fullName`} />
      ),
    },
    {
      name: "Email",
      cell: (row: any, index: number) => <InputField placeholder="Email" control={form.control} name={`staff.${index}.email`} />,
    },
    {
      name: "Position",
      cell: (row: any, index: number) => (
        <InputField placeholder="Position" control={form.control} name={`staff.${index}.jobRole`} />
      ),
    },
    {
      name: "Department",
      cell: (row: any, index: number) => (
        <InputField placeholder="Department" control={form.control} name={`staff.${index}.jobRole`} />
      ),
    },
    {
      name: "",
      cell: (row: any, index: number) => (
        <div className="flex gap-2 items-center">
          <Button
            variant="ghost"
            type="button"
            size="sm"
            disabled={!form.getValues().staff[index].fullName}
            className="text-error-red rounded-[5px]"
            onClick={() => setOpen(true)}
          >
            Complete Details <ArrowRight size={12} color="red" />
          </Button>

          {fields.length > 1 && (
            <Button variant="ghost" className="p-1" onClick={() => remove(index)}>
              <Trash size={12} color="#DB4A35" />
            </Button>
          )}
        </div>
      ),
      grow: 2,
    },
  ];

  // Function to add a new row
  const addNewRow = () => {
    append({
      accountNumber: "",
      address: "",
      bankName: "",
      dateOfBirth: "",
      educationLevel: "",
      email: "",
      employmentStartDate: "",
      employmentType: "",
      fullName: "",
      gender: "MALE",
      institution: "",
      jobRole: "",
      maritalStatus: "",
      phoneNumber: "",
      salary: "",
    });
  };

  return (
    <form id="save-other-staff" className="px-[54px] space-y-7">
      <StepHeader formId="save-other-staff" name="Add Non-Academic Staff Record" submitText="Update staff record" />

      <main>
        {loading ? (
          <div className="flex items-center justify-center">
            <Loader2 className="animate-spin" size={20} color="#000" />
          </div>
        ) : (
          <Form {...form}>
            <section className="rounded-[20px] bg-[#DBE5F0] p-8 border border-grey-100 mt-4">
              <div className="bg-background p-8 space-y-5">
                <Table columns={columns} data={fields || []} />
                <div
                  className="flex items-center p-2 bg-[#CFE5FC] w-fit text-sm rounded-full gap-2 cursor-pointer hover:bg-[#B8DAFC] transition-colors"
                  onClick={addNewRow}
                >
                  <Plus size={15} /> Add another row
                </div>
              </div>
            </section>
          </Form>
        )}
      </main>
      <SuccessModal open={openSuccess} setOpen={setOpenSuccess} />
      <ManualStaffDetailsModal open={open} setOpen={setOpen} onSuccess={openSuccess} setSuccess={setOpenSuccess} />
      <FailedModal open={openFailed} setOpen={setOpenFailed} />
    </form>
  );
};

export default Page;
