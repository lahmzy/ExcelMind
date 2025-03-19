"use client";

import SchoolProfileForm from "@/components/admin/setup-forms/SchoolProfileForm";
import { CREATE_ACADEMIC_SESSION } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { GET_ORGANIZATION_SETUP } from "@/hooks/graphql/queries/admin/useOrganizationSetup";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import useSchoolSetupStore from "@/store/school-setup-store";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";
import { z } from "zod";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

export const FormSchema = z.object({
  logo: z.any(),
  schoolName: z.string().min(2, "'School Name' is required"),
  email: z.string().email("'Email' is invalid"),
  country: z.string().min(2, "'Country' is required"),
  state: z.string().min(2, "'State' is required"),
  sessionYear: z.string().min(2, "'Session Year' is required"),
  sessionDuration: z.object({
    from: z.union([
      z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
      z.string(),
    ]),
    to: z.union([
      z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
      z.string(),
    ]),
  }),
  id: z.string().optional(),
  numberOfTerms: z.string().min(1, "'Number of Terms' is required"),
  terms: z.array(
    z.object({
      duration: z.object({
        from: z.union([
          z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
          z.string(),
        ]),
        to: z.union([
          z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
          z.string(),
        ]),
      }),
      isActive: z.boolean().optional(),
      id: z.string().optional(),
    }),
  ),
});

export type FormType = z.infer<typeof FormSchema>;

const SchoolProfile = () => {
  const { steps } = useOnboardingSteps();
  const { goToStep } = useSchoolSetupStore();
  const [createAcademicSession, { loading }] = useMutation(CREATE_ACADEMIC_SESSION);

  async function onSubmit(val: FormType) {
    const sessionPayload = {
      endDate: val.sessionDuration.to,
      startDate: val.sessionDuration.from,
      sessionYear: val.sessionYear,
      terms: val.terms.map((item, i) => {
        return {
          endDate: item.duration.to,
          startDate: item.duration.from,
          name: `Term ${i + 1}`,
          termPlacementPosition: i + 1,
          isActive: item.isActive,
        };
      }),
    };
    const result = await createAcademicSession({
      variables: {
        createAcademicSessionInput: {
          ...sessionPayload,
        },
      },
      refetchQueries: [{ query: GET_ORGANIZATION_SETUP }],
    });

    if (result.data.admin_createAcademicSession?.status === "error") {
      toast.error(result.data.admin_createAcademicSession.message);
    }
    if (result.data?.admin_createAcademicSession.status === "success") {
      toast.success(result.data.admin_createAcademicSession.message);
      goToStep(3);
    }
  }

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="schoolProfileForm" isSubmitting={loading} />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker steps={steps} />

        <SchoolProfileForm onSubmit={onSubmit} />
      </section>
    </main>
  );
};

export default SchoolProfile;
