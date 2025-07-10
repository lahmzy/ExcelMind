"use client";

import CountrySelector from "@/components/form/CountrySelector";
import DateRangePicker from "@/components/form/DateRangePicker";
import FileUpload from "@/components/form/FileUpload";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import StateSelector from "@/components/form/StateSelector";
import { Calendar } from "@/components/ui/calendar";
import { Form } from "@/components/ui/form";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { zodResolver } from "@hookform/resolvers/zod";
import { Country, State } from "country-state-city";
import { InfoCircle } from "iconsax-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FormSchema, FormType } from "../dashboard/school-setup/steps/SchoolProfile";

const countries = Country.getAllCountries();

interface SchoolProfileProps {
  onSubmit: (data: FormType) => void;
}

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

  const states = State.getStatesOfCountry(country);

  const handleCountrySelect = (isoCode: string) => {
    setCountry(isoCode);
  };

  const currentLogo = orgInfo?.logo || null;

  // for edit form
  const academicTerms = useMemo(() => {
    return terms?.map((item) => {
      return {
        duration: {
          from: new Date(item.startDate).toISOString(),
          to: new Date(item.endDate).toISOString(),
        },
        id: item.id,
        isActive: item.isActive,
      };
    });
  }, [terms?.length]);

  // for edit form
  useEffect(() => {
    if (user?.userId) {
      if (user.country) {
        const selectedCountry = countries.find((country) => country.name === user.country);
        setCountry(selectedCountry?.isoCode ?? "");
      }
      const getAcademicYear = academicYear?.sessionYear
        ? `${academicYear.sessionYear.slice(0, 4)}/${academicYear.sessionYear.slice(4)}`
        : "";

      const data = {
        country: user.country,
        state: user.state,
        email: user.email,
        logo: orgInfo?.logo || user.avatarUrl || undefined,
        schoolName: user?.schoolName,
        sessionYear: getAcademicYear,
        id: academicYear?.id,
        numberOfTerms: terms?.length.toString() || "1",
        terms: academicTerms ?? [],
        ...(academicYear?.startDate && { sessionDuration: { from: academicYear.startDate, to: academicYear.endDate } }),
      };
      form.reset(data);
    }
  }, [form, user, countries, academicYear, terms.length, academicTerms, orgInfo?.logo]);

  const [startYear, endYear] = sessionYear.split("/").map(Number);
  const startDate = form.watch("sessionDuration.from");
  const endDate = form.watch("sessionDuration.to");
  const termsDuration = form.watch("terms");

  function getNextTermDuration(index: number): { before: Date; after: Date } {
    if (termsDuration) {
      const previousTermFrom = termsDuration[index - 1]?.duration?.from;
      const previousTermTo = termsDuration[index - 1]?.duration?.to;

      return {
        before: new Date(
          new Date(previousTermTo).getFullYear(),
          new Date(previousTermTo).getMonth(),
          new Date(previousTermTo).getDate(),
        ),
        after: new Date(
          new Date(previousTermFrom).getFullYear(),
          new Date(previousTermFrom).getMonth(),
          new Date(previousTermFrom).getDate(),
        ),
      };
    }
    return {
      before: new Date(),
      after: new Date(),
    };
  }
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
                maxSize={1}
                className="bg-white"
                supportedFilesLabel="Supported Formats: JPEG, JPG, PNG.  Max Size: 1MB"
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
                  <DateRangePicker
                    disabled={!sessionYear}
                    control={form.control}
                    name="sessionDuration"
                    // fromYear={startYear}
                    toYear={endYear}
                    startMonth={new Date(startYear, 0)}
                  />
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
                        <DateRangePicker
                          name={`terms.${index}.duration`}
                          control={form.control}
                          disabled={{
                            before:
                              index === 0
                                ? new Date(
                                    new Date(startDate).getFullYear(),
                                    new Date(startDate).getMonth(),
                                    new Date(startDate).getDate(),
                                  )
                                : getNextTermDuration(index).before,
                            after: new Date(
                              new Date(endDate).getFullYear(),
                              new Date(endDate).getMonth(),
                              new Date(endDate).getDate(),
                            ),
                          }}
                          startMonth={new Date(new Date(startDate).getFullYear(), new Date(startDate).getMonth())}
                          endMonth={new Date(new Date(endDate).getFullYear(), new Date(endDate).getMonth())}
                        />
                      </div>
                      <div className="space-y-2 flex justify-end">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            {...form.register(`terms.${index}.isActive`)}
                            onChange={(e) => {
                              const checkboxes = form.getValues("terms").map((term, i) => ({
                                ...term,
                                isActive: i === index ? e.target.checked : false,
                              }));
                              form.setValue("terms", checkboxes);
                            }}
                          />
                          <span className="text-sm font-medium text-gray-500">Active Term</span>
                        </label>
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
