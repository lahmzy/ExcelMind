"use client";

import { CustomInput } from "@/components/CustomInput";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import useAdminAuthStore from "@/store/admin-auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Country, State } from "country-state-city";
import { Check, ChevronsUpDown } from "lucide-react";
import { useState } from "react";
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
  const { addUser, updateStep } = useAdminAuthStore();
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

  const states = State.getStatesOfCountry(country);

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
                  <CustomInput {...field} placeholder="Type in your school name" />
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
                  <CustomInput {...field} placeholder="Type in your email address" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">Country</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          "flex h-auto justify-between p-4 w-full border bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-400 text-grey-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium text-base rounded-[5px] border-grey-200",
                        )}
                      >
                        <span>
                          {field.value ? countries?.find((country) => country.name === field.value)?.name : "Select country..."}
                        </span>
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="p-0">
                    <Command>
                      <CommandInput placeholder="Search country..." />
                      <CommandList>
                        <CommandEmpty>No country found.</CommandEmpty>
                        <CommandGroup>
                          {countries?.map((country) => (
                            <CommandItem
                              key={country.isoCode}
                              value={country.name}
                              onSelect={() => {
                                setCountry(country.isoCode);
                                form.setValue("country", country.name);
                              }}
                            >
                              <Check className={cn("mr-2 h-4 w-4", field.value === country.name ? "opacity-100" : "opacity-0")} />
                              {country.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">State</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          "flex h-auto justify-between p-4 w-full border bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-400 text-grey-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium text-base rounded-[5px] border-grey-200",
                        )}
                        disabled={!country}
                      >
                        <span>{field.value ? states?.find((state) => state.name === field.value)?.name : "Select state..."}</span>
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="p-0">
                    <Command>
                      <CommandInput placeholder="Search country..." />
                      <CommandList>
                        <CommandEmpty>No state found.</CommandEmpty>
                        <CommandGroup>
                          {states?.map((state) => (
                            <CommandItem
                              key={state.isoCode}
                              value={state.name}
                              onSelect={() => {
                                form.setValue("state", state.name);
                              }}
                            >
                              <Check className={cn("mr-2 h-4 w-4", field.value === state.name ? "opacity-100" : "opacity-0")} />
                              {state.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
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
