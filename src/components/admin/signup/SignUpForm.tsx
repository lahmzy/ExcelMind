"use client";

import { CustomInput } from "@/components/CustomInput";
import ComboBox from "@/components/form/ComboBox";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import useAdminAuthStore from "@/store/admin-auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Country, State } from "country-state-city";
import { Check, ChevronsUpDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const countries = Country.getAllCountries();

const FormSchema = z.object({
  schoolName: z.string().min(2, "'School Name' is required"),
  email: z.string().email(),
  country: z.string().min(2, "'Country' is required"),
  state: z.string().min(2, "'State' is required"),
});

type FormType = z.infer<typeof FormSchema>;
const SignUpForm = () => {
  const { addUser, updateStep, data } = useAdminAuthStore();
  const [country, setCountry] = useState("");

  const form = useForm<FormType>({
    defaultValues: {
      schoolName: "",
      email: "",
      country: "",
      state: "",
    },
    resolver: zodResolver(FormSchema),
  });

  useEffect(() => {
    if (data?.user) {
      form.reset({
        country: data.user?.country,
        email: data.user?.email,
        state: data.user?.state,
        schoolName: data.user?.schoolName,
      });
    }
  }, [data?.user]);

  const countryValue = form.watch("country");
  const states = State.getStatesOfCountry(country);

  useEffect(() => {
    if (countryValue) {
      const selectedCountry = countries.find((item) => item.name === countryValue);
      setCountry(selectedCountry?.isoCode ?? "");
    }
  }, [countryValue]);

  const allCountries = useMemo(() => {
    return countries.map((country) => ({
      name: country.name,
      value: country.isoCode,
    }));
  }, []);

  const countryStates = useMemo(() => {
    return states.map((state) => ({
      name: state.name,
      value: state.name,
    }));
  }, [states]);

  function onSubmit(val: FormType) {
    addUser(val);
    updateStep(1);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-4 mb-6">
          <FormField
            control={form.control}
            name="schoolName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">School Name</FormLabel>
                <FormControl>
                  <CustomInput {...field} placeholder="Type in your school name" className="text-black" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">School email address</FormLabel>
                <FormControl>
                  <CustomInput {...field} placeholder="Type in your email address" className="text-black" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <ComboBox
            control={form.control}
            data={allCountries}
            name="country"
            className="text-black"
            label="Country"
            placeholder="Select Country..."
          />
          <ComboBox
            control={form.control}
            data={countryStates}
            name="state"
            className="text-black"
            label="State"
            placeholder="Select State..."
          />
        </div>
        <div className="">
          <Button className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium">
            All done. let&apos;s move on
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default SignUpForm;
