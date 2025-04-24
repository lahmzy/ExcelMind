"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAcademicSession } from "@/hooks/graphql/queries/admin/useAcademicSession";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { CLASS_MATCH } from "@/lib/utils";
import { useSchoolClasses } from "@/store/class-arms-store";
import React, { useEffect, useMemo, useState } from "react";
import AssessmentTimetable from "./Assessment/AssessmentTimetable";
import ClassTimetable from "./ClassTimetable";
import Settings from "./Settings";

const Timetable = () => {
  const { terms, isLoading: isTermsLoading } = useTerms();
  const { academicYear, isLoading: isAcademicSessionLoading } = useCurrentAcademicSession();

  // term/session options
  const [options, setOptions] = useState<{ title: string; value: string }[]>();

  const [termFilter, setTermFilter] = useState("");

  const { classLevels } = useClassLevels();
  const { setData } = useSchoolClasses();

  const classWithArms = useMemo(() => {
    return (
      classLevels?.flatMap(
        (item) =>
          item.classArms?.map((arm) => ({
            formattedArmTitle: `${CLASS_MATCH[item.className] || item.className} - ${arm.classArmName ?? ""}`,
            armTitle: `${item.className ?? ""} - ${arm.classArmName ?? ""}`,
            armId: arm?.id ?? "",
            classId: item?.id ?? "",
            className: item?.className ?? "",
            formattedClassName: CLASS_MATCH[item?.className] || item?.className,
          })) || [],
      ) || []
    );
  }, [classLevels]);

  useEffect(() => {
    if (classWithArms && classWithArms.length > 0) {
      setData(classWithArms);
    }
  }, [classLevels]);

  const tabs = [
    {
      id: "class",
      label: "Class Timetable",
      component: <ClassTimetable />,
    },
    {
      id: "assessments",
      label: "Assessment timetable",
      component: <AssessmentTimetable />,
    },
    {
      id: "settings",
      label: "Settings",
      component: <Settings />,
    },
  ];

  useEffect(() => {
    if (terms && academicYear?.sessionYear) {
      const refinedYear = `${academicYear.sessionYear?.slice(0, 4)}/${academicYear.sessionYear?.slice(4)}`;
      const opts = terms.map((item) => ({
        title: refinedYear + " " + item.name,
        value: item.id,
      }));
      setOptions(opts);
      // Set initial value if termFilter is empty and we have options
      if (!termFilter && opts.length > 0) {
        setTermFilter(opts[0].value);
      }
    }
  }, [academicYear?.sessionYear, terms?.length, termFilter]);

  return (
    <section className="space-y-[38px]">
      <div className="flex justify-between gap-3 mb-6 px-12 py-6 ">
        <div className="space-y-2">
          <h1 className="text-2xl tracking-[0%] text-black font-bold">Timetable</h1>
          <p className="tracking-[0%] text-grey-500">An appropriate subheading goes in here</p>
        </div>
        <div className="flex items-center gap-4">
          <Select
            disabled={isTermsLoading || isAcademicSessionLoading}
            onValueChange={(val) => setTermFilter(val)}
            value={termFilter}
          >
            <SelectTrigger className="px-4 py-[10px] text-sm font-medium text-custom-blue border-[0.5px] border-custom-blue h-auto bg-transparent">
              <SelectValue placeholder="Term" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {options?.map((item) => (
                  <SelectItem key={item?.value} value={item?.value}>
                    {item.title}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      <main>
        <Card className="shadow-none border-none">
          <CardContent className="py-3 px-0">
            <Tabs defaultValue={tabs[0].id} className="w-full ">
              <TabsList className="border-b w-full flex justify-start gap-5 bg-grey-100 rounded-none h-auto px-10">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="data-[state=active]:border-b-2 text-grey-400 font-bold data-[state=active]:border-[#107FEF] data-[state=active]:shadow-none py-3 my-0
                        data-[state=active]:text-black tracking-[0px] rounded-none px-4  
                        data-[state=active]:bg-transparent hover:text-black transition-colors"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {tabs.map((tab) => (
                <TabsContent key={tab.id} value={tab.id} className="pt-6 px-10">
                  <div className="">{tab.component}</div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </section>
  );
};

export default Timetable;
