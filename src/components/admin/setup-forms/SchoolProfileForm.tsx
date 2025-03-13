"use client";

import CountrySelector from "@/components/form/CountrySelector";
import DateRangePicker from "@/components/form/DateRangePicker";
import FileUpload from "@/components/form/FileUpload";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import StateSelector from "@/components/form/StateSelector";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useUserInfo from "@/hooks/useUserInfo";
import { zodResolver } from "@hookform/resolvers/zod";
import { Country, State } from "country-state-city";
import { InfoCircle } from "iconsax-react";
import { format } from "path";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const countries = Country.getAllCountries();

type SchoolProfileType = {
  step: number;
};

const FormSchema = z.object({
  logo: z.any().optional(),
  schoolName: z.string().min(2, "'School Name' is required"),
  email: z.string().email("'Email' is invalid"),
  country: z.string().min(2, "'Country' is required"),
  state: z.string().min(2, "'State' is required"),
  sessionYear: z.string().min(2, "'Session Year' is required"),
  sessionDuration: z.object({
    from: z.union([
      z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
      z.string().transform((val) => new Date(val).toISOString()),
    ]),

    to: z.union([
      z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
      z.string().transform((val) => new Date(val).toISOString()),
    ]),
  }),
  numberOfTerms: z.string().min(1, "'Number of Terms' is required"),
  terms: z.array(
    z.object({
      duration: z.object({
        from: z.union([
          z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
          z.string().transform((val) => new Date(val).toISOString()),
        ]),
        to: z.union([
          z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
          z.string().transform((val) => new Date(val).toISOString()),
        ]),
      }),
    }),
  ),
});

type FormType = z.infer<typeof FormSchema>;

interface SchoolProfileProps {
  onSubmit: (data: FormType) => void;
}

const SchoolProfileForm = ({ onSubmit }: SchoolProfileProps) => {
  const [country, setCountry] = useState("");
  const { user } = useCurrentUser();
  const { academicYear } = useCurrentAcademicSession();
  const { orgInfo } = useOrganizationInfo();
  const { terms } = useTerms();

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
  const numberOfTerms = form.watch("numberOfTerms");

  const academicTerms = useMemo(() => {
    return terms?.map((item) => {
      return {
        duration: {
          from: new Date(item.startDate).toISOString(),
          to: new Date(item.endDate).toISOString(),
        },
      };
    });
  }, [terms?.length]);

  console.log({ formValues: form.getValues(), err: form.formState.errors });

  useEffect(() => {
    if (user?.userId) {
      if (user.country) {
        const selectedCountry = countries.find((country) => country.name === user.country);
        setCountry(selectedCountry?.isoCode ?? "");
      }
      const getAcademicYear = academicYear?.sessionYear
        ? `${academicYear.sessionYear.slice(0, 4)}/${academicYear.sessionYear.slice(4)}`
        : "";

      form.reset({
        country: user.country,
        state: user.state,
        email: user.email,
        logo: orgInfo?.logo || user.avatarUrl || undefined,
        schoolName: user?.schoolName,
        sessionYear: getAcademicYear,
        sessionDuration: {
          from: academicYear?.startDate || "",
          to: academicYear?.endDate || "",
        },
        numberOfTerms: terms?.length.toString() || "1",
        terms: academicTerms ?? [],
      });
    }
  }, [form, user, academicYear, terms.length, academicTerms, orgInfo?.logo]);

  const states = State.getStatesOfCountry(country);

  const handleCountrySelect = (isoCode: string) => {
    setCountry(isoCode);
  };
  const currentLogo = orgInfo?.logo || null;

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

  return (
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
                initialImage={currentLogo}
              />
            </div>

            <InputField
              label="School Name"
              name="schoolName"
              disabled
              placeholder="Type in your school name"
              control={form.control}
            />

            <InputField
              label="School Email"
              name="email"
              placeholder="Type in your email address"
              control={form.control}
              type="email"
              disabled
            />

            <div className="grid grid-cols-2 w-full gap-6">
              <CountrySelector label="Country" name="country" control={form.control} onCountrySelect={handleCountrySelect} />

              <StateSelector label="State" name="state" states={states} control={form.control} />
            </div>

            <div className="space-y-6">
              <h2 className="text-base font-medium text-gray-900">Academic session</h2>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500">Session year</h3>
                  <div className="">
                    <SelectField<FormType>
                      name="sessionYear"
                      control={form.control}
                      options={sessionYearOptions}
                      placeholder="e.g 2024/2025"
                      key={Date.now()}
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
                  <h3 className="text-sm font-medium text-gray-500">Session Duration</h3>
                  <DateRangePicker control={form.control} name="sessionDuration" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 space-y-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500">No of terms</h3>
                  <SelectField<FormType>
                    name="numberOfTerms"
                    control={form.control}
                    options={termOptions}
                    placeholder="Select number of terms"
                    className="sm:min-w-[199px]"
                    key={Date.now() + 1} //Prevents select field from reverting its field value to default after initial rending
                  />
                </div>

                {/* Dynamic Term Fields */}
                <div className=" w-full bg-grey-100 rounded-[10px] space-y-4 p-4">
                  {Array.from({ length: Number(numberOfTerms) }).map((_, index) => (
                    <div key={index} className=" rounded-lg space-y-4">
                      <h3 className="text-sm font-bold text-gray-900">Term {index + 1}</h3>

                      <div className="space-y-2">
                        <p className="text-grey-500 font-medium text-base tracking-[0%]">Term Duration</p>
                        <DateRangePicker name={`terms.${index}.duration`} control={form.control} placeholder="start" />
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
  );
};

export default SchoolProfileForm;
