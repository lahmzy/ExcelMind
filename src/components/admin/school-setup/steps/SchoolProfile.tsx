"use client";

import { useForm } from "react-hook-form";
import StepTracker from "../StepTracker";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import InputField from "@/components/form/InputField";
import { Form } from "@/components/ui/form";
import CountrySelector from "@/components/form/CountrySelector";
import StateSelector from "@/components/form/StateSelector";
import SelectField from "@/components/form/SelectField";
import { useState } from "react";
import { State } from "country-state-city";
import StepHeader from "../StepHeader";
import DatePicker from "@/components/form/DatePicker";
import FileUpload from "@/components/form/FileUpload";

type SchoolProfileType = {
  step: string;
};

const FormSchema = z.object({
  logo: z.instanceof(File).optional().nullable(),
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
    })
  ),
});

type FormType = z.infer<typeof FormSchema>;

const SchoolProfile = ({ step }: SchoolProfileType) => {
  const [country, setCountry] = useState("");
  const [numberOfTerms, setNumberOfTerms] = useState<number>(1);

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
  ];

  const termOptions = [
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "3", label: "3" },
  ];

  function onSubmit(val: FormType) {
    console.log("Form Values:", val);
  }

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="schoolProfileForm" />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker step={step} />

        <section className="lg:col-span-2 bg-white rounded-lg shadow-sm">
          <div className="p-4 lg:p-8 space-y-8">
            <Form {...form}>
              <form
                id="schoolProfileForm"
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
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

                <InputField
                  label="School Name"
                  name="schoolName"
                  placeholder="Type in your school name"
                  control={form.control}
                />

                <InputField
                  label="School Email"
                  name="email"
                  placeholder="Type in your email address"
                  control={form.control}
                  type="email"
                />

                <div className="grid grid-cols-2 w-full gap-6">
                  <CountrySelector
                    label="Country"
                    name="country"
                    control={form.control}
                    onCountrySelect={handleCountrySelect}
                  />

                  <StateSelector
                    label="State"
                    name="state"
                    states={states}
                    control={form.control}
                  />
                </div>

                <div className="space-y-6">
                  <h2 className="text-base font-medium text-gray-900">
                    Academic session
                  </h2>

                  <div className="grid grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-gray-500">
                        Session year
                      </h3>
                      <SelectField<FormType>
                        name="sessionYear"
                        control={form.control}
                        options={sessionYearOptions}
                        placeholder="e.g 2024/2025"
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-gray-500">
                        Start date
                      </h3>
                      <DatePicker
                        name="sessionStartDate"
                        control={form.control}
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-gray-500">
                        End date
                      </h3>
                      <DatePicker
                        name="sessionEndDate"
                        control={form.control}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 space-y-6">
                    <div className="col-span-2 space-y-2">
                      <h3 className="text-sm font-medium text-gray-500">
                        No of terms
                      </h3>
                      <SelectField<FormType>
                        name="numberOfTerms"
                        control={form.control}
                        options={termOptions}
                        onChange={handleTermsChange}
                        placeholder="Select number of terms"
                      />
                    </div>

                    {/* Dynamic Term Fields */}
                    <div className="col-span-3 w-full space-y-10">
                      {Array.from({ length: numberOfTerms }).map((_, index) => (
                        <div
                          key={index}
                          className="bg-gray-50 p-6 rounded-lg space-y-6"
                        >
                          <h3 className="text-sm font-medium text-gray-900">
                            Term {index + 1}
                          </h3>

                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <h4 className="text-sm font-medium text-gray-500">
                                Start date
                              </h4>
                              <DatePicker
                                name={`terms.${index}.startDate`}
                                control={form.control}
                              />
                            </div>

                            <div className="space-y-2">
                              <h4 className="text-sm font-medium text-gray-500">
                                End date
                              </h4>
                              <DatePicker
                                name={`terms.${index}.endDate`}
                                control={form.control}
                              />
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
