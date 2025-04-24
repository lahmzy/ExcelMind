"use client";

import AutoComplete from "@/components/form/AutoComplete";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import CustomSelect from "@/components/select/CustomSelect";
import CustomTabs from "@/components/tabs/Tabs";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CREATE_TIMETABLE_STRUCTURE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import { useTimetableStructures } from "@/hooks/graphql/queries/admin/academics/timetable/useTimetableStructure";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add, Information } from "iconsax-react";
import { Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import TimetableNewForm from "./TimetableNewForm";
import TimetableTemplateForm from "./TimetableTemplateForm";

const TimetableFormSchema = z.object({
  assemblyDays: z.array(z.string()),
  assemblyEndTime: z.string(),
  assemblyStartTime: z.string(),
  breakPeriods: z.array(
    z.object({
      name: z.string(),
      startTime: z.string(),
      endTime: z.string(),
    }),
  ),
  classLevelId: z.string(),
  schoolActivitiesEndTime: z.string(),
  schoolActivitiesStartTime: z.string(),
  schoolDays: z.array(z.object({ title: z.string(), value: z.string() })),
  isDefault: z.boolean(),
  totalPeriodsPerDay: z
    .number()
    .or(z.string().transform((val) => parseFloat(val)))
    .refine((val) => !isNaN(val), "'Total Period Per Day' must be a valid number"),
});

type TimetableFormType = z.infer<typeof TimetableFormSchema>;

const daysOfWeek = [
  {
    title: "Monday",
    value: "MONDAY",
  },
  {
    title: "Tuesday",
    value: "TUESDAY",
  },
  {
    title: "Wednesday",
    value: "WEDNESDAY",
  },
  {
    title: "Thursday",
    value: "THURSDAY",
  },
  {
    title: "Friday",
    value: "FRIDAY",
  },
  {
    title: "Saturday",
    value: "SATURDAY",
  },
  {
    title: "Sunday",
    value: "SUNDAY",
  },
];

function TemplateComp() {
  const { data: timetableStructure, isLoading: structureLoading } = useTimetableStructures();

  console.log({ timetableStructure });
  return (
    <div className="w-fit mb-8">
      <CustomSelect label="Templates Available" options={[{ label: "JSS1", value: "Jss 2" }]} />
    </div>
  );
}

const TimetableForm = ({ selectedClassId }: { selectedClassId: string }) => {
  const { data: timetableStructure, isLoading: structureLoading } = useTimetableStructures();

  const tabs = [
    {
      id: "all",
      label: "Use an Existing Template",
      component: <TimetableTemplateForm selectedClassId={selectedClassId} />,
    },
    {
      id: "new",
      label: "Create New Timetable Structure",
      component: <TimetableNewForm selectedClassId={selectedClassId} />,
    },
  ];

  return (
    <>
      {structureLoading ? (
        <div className="flex justify-center">
          <Loader className="animate-spin" />
        </div>
      ) : timetableStructure ? (
        timetableStructure?.length > 0 && (
          <div className="">
            <Tabs defaultValue={tabs[0].id} className="w-full">
              <TabsList className="border-none w-full flex justify-start gap-5 bg-grey-100 rounded-none h-auto px-10">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="data-[state=active]:border-b-2 text-grey-400 font-bold data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-3 my-0
                        data-[state=active]:text-black tracking-[0px] rounded-none px-4  
                        data-[state=active]:bg-transparent hover:text-black transition-colors"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {tabs.map((tab) => (
                <TabsContent key={tab.id} value={tab.id} className="mt-6">
                  <div className="">{tab.component}</div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        )
      ) : (
        <TimetableNewForm selectedClassId={selectedClassId} />
      )}
    </>
  );
};

export default TimetableForm;
