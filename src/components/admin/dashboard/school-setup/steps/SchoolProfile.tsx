"use client";

import SchoolProfileForm from "@/components/admin/setup-forms/SchoolProfileForm";
import { CREATE_ACADEMIC_SESSION } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import useSchoolSetupStore from "@/store/school-setup-store";
import { useMutation } from "@apollo/client";
import { Country } from "country-state-city";
import { toast } from "sonner";
import { z } from "zod";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

const countries = Country.getAllCountries();

type SchoolProfileType = {
  step: number;
};

const FormSchema = z.object({
  logo: z.any(),
  schoolName: z.string().min(2, "'School Name' is required"),
  email: z.string().email("'Email' is invalid"),
  country: z.string().min(2, "'Country' is required"),
  state: z.string().min(2, "'State' is required"),
  sessionYear: z.string().min(2, "'Session Year' is required"),
  sessionStartDate: z.date({ required_error: "'Start Date' is required" }),
  sessionEndDate: z.date({ required_error: "'End Date' is required" }),
  numberOfTerms: z.string().min(1, "'Number of Terms' is required"),
  terms: z.array(
    z.object({
      startDate: z.date({ required_error: "Term start date is required" }),
      endDate: z.date({ required_error: "Term end date is required" }),
    }),
  ),
});

type FormType = z.infer<typeof FormSchema>;

const SchoolProfile = () => {
  const { steps } = useOnboardingSteps();
  const { goToStep, updateCompletedSteps } = useSchoolSetupStore();
  const [createAcademicSession, { loading }] = useMutation(CREATE_ACADEMIC_SESSION);

  async function onSubmit(val: FormType) {
    const sessionPayload = {
      endDate: new Date(val.sessionEndDate).toISOString(),
      sessionYear: val.sessionYear,
      startDate: new Date(val.sessionStartDate).toISOString(),
      terms: val.terms.map((item, i) => {
        return {
          endDate: new Date(item.endDate).toISOString(),
          startDate: new Date(item.startDate).toISOString(),
          name: `Term ${i + 1}`,
          termPlacementPosition: i,
        };
      }),
    };
    const result = await createAcademicSession({
      variables: {
        createAcademicSessionInput: {
          ...sessionPayload,
        },
      },
    });

    if (result.data.createAcademicSession?.status === "error") {
      toast.error(result.data.createAcademicSession.message);
    }
    if (result.data?.createAcademicSession.status === "success") {
      toast.success(result.data.createAcademicSession.message);
      updateCompletedSteps(2);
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
