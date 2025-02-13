"use client";

import CountrySelector from "@/components/form/CountrySelector";
import DatePicker from "@/components/form/DatePicker";
import FileUpload from "@/components/form/FileUpload";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import StateSelector from "@/components/form/StateSelector";
import { Form } from "@/components/ui/form";
import { CREATE_ACADEMIC_SESSION } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import useUserInfo from "@/hooks/useUserInfo";
import useSchoolSetupStore from "@/store/school-setup-store";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Country, State } from "country-state-city";
import { InfoCircle } from "iconsax-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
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
  const [country, setCountry] = useState("");
  const [numberOfTerms, setNumberOfTerms] = useState<number>(1);
  const user = useUserInfo();
  const [createAcademicSession, { loading }] = useMutation(CREATE_ACADEMIC_SESSION);
  const { steps } = useOnboardingSteps();
  const { updateStep, updateCompletedSteps } = useSchoolSetupStore();

  const form = useForm<FormType>({
    defaultValues: {
      schoolName: "",
      email: "",
      country: "",
      state: "",
      sessionYear: "",
      numberOfTerms: "1",
      terms: [],
    },
    resolver: zodResolver(FormSchema),
  });

  const sessionYear = form.watch("sessionYear");

  useEffect(() => {
    if (user?.userId) {
      if (user.country) {
        const selectedCountry = countries.find((country) => country.name === user.country);
        setCountry(selectedCountry?.isoCode ?? "");
      }
      form.reset({ country: user.country, state: user.state, email: user.email, schoolName: user?.schoolName });
    }
  }, [user]);

  const states = State.getStatesOfCountry(country);

  const handleCountrySelect = (isoCode: string) => {
    setCountry(isoCode);
  };

  const handleTermsChange = (value: string) => {
    const numTerms = parseInt(value);
    setNumberOfTerms(numTerms);

    // Initialize or update terms array
    const terms = Array(numTerms)
      .fill(null)
      .map(() => ({
        startDate: new Date(),
        endDate: new Date(),
      }));

    form.setValue("terms", terms);
  };

  const sessionYearOptions = [
    { value: "2024/2025", label: "2024/2025" },
    { value: "2025/2026", label: "2025/2026" },
    { value: "2026/2027", label: "2026/2027" },
    { value: "2027/2028", label: "2027/2028" },
    { value: "2028/2029", label: "2028/2029" },
  ];

  const termOptions = [
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "3", label: "3" },
  ];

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
      updateStep(3);
    }
  }

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="schoolProfileForm" isSubmitting={loading} />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker steps={steps} />

        <section className="lg:col-span-2 bg-white rounded-lg shadow-sm">
          <div className="p-4 lg:p-8 space-y-8">
            <Form {...form}>
              <form id="schoolProfileForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-sm font-medium text-gray-500">Logo</h2>
                  <FileUpload<FormType>
                    name="logo"
                    control={form.control}
                    accept="image/jpeg,image/jpg,image/png"
                    maxSize={5}
                    className="bg-white"
                  />
                </div>

                <InputField label="School Name" name="schoolName" placeholder="Type in your school name" control={form.control} />

                <InputField
                  label="School Email"
                  name="email"
                  placeholder="Type in your email address"
                  control={form.control}
                  type="email"
                />

                <div className="grid grid-cols-2 w-full gap-6">
                  <CountrySelector label="Country" name="country" control={form.control} onCountrySelect={handleCountrySelect} />

                  <StateSelector label="State" name="state" states={states} control={form.control} />
                </div>

                <div className="space-y-6">
                  <h2 className="text-base font-medium text-gray-900">Academic session</h2>

                  <div className="grid grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-gray-500">Session year</h3>
                      <div className="">
                        <SelectField<FormType>
                          name="sessionYear"
                          control={form.control}
                          options={sessionYearOptions}
                          placeholder="e.g 2024/2025"
                        />
                        {sessionYear && (
                          <p className="text-xs mt-1 flex items-start text-primary-blue-200 gap-1">
                            <InfoCircle size="14" color="#107FEF" />
                            {`You have selected ${sessionYear} session. This cannot be changed after submitting`}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-gray-500">Start date</h3>
                      <DatePicker name="sessionStartDate" control={form.control} />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-gray-500">End date</h3>
                      <DatePicker name="sessionEndDate" control={form.control} />
                    </div>
                  </div>

                  <div className="flex gap-6 space-y-6">
                    <div className="col-span-2 space-y-2">
                      <h3 className="text-sm font-medium text-gray-500">No of terms</h3>
                      <SelectField<FormType>
                        name="numberOfTerms"
                        control={form.control}
                        options={termOptions}
                        onChange={handleTermsChange}
                        placeholder="Select number of terms"
                        className="sm:min-w-[199px]"
                      />
                    </div>

                    {/* Dynamic Term Fields */}
                    <div className="flex-1 w-full bg-grey-100 rounded-[10px] space-y-4 p-4">
                      {Array.from({ length: numberOfTerms }).map((_, index) => (
                        <div key={index} className=" rounded-lg space-y-6">
                          <h3 className="text-sm font-medium text-gray-900">Term {index + 1}</h3>

                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <h4 className="text-sm font-medium text-gray-500">Start date</h4>
                              <DatePicker name={`terms.${index}.startDate`} control={form.control} />
                            </div>

                            <div className="space-y-2">
                              <h4 className="text-sm font-medium text-gray-500">End date</h4>
                              <DatePicker name={`terms.${index}.endDate`} control={form.control} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </form>
            </Form>
          </div>
        </section>
      </section>
    </main>
  );
};

export default SchoolProfile;
