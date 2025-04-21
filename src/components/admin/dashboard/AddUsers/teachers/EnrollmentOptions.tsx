import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import React, { useEffect, useState } from "react";

const EnrollmentOptions = ({ row }: { row: CreateTeacher }) => {
  const { setTeachers, teachers } = useAdminCreateUserStore();
  const [value, setValue] = useState("");

  useEffect(() => {
    if (row.canEnroll) {
      if (row.canEnroll === "yes") {
        setValue("Yes");
      } else {
        setValue("No");
      }
    }
  }, [row.canEnroll]);

  function handleSelect(val: string) {
    const teachersCopy = [...teachers];
    const index = teachersCopy.findIndex((item) => item.email === row.email);

    if (index !== -1) {
      teachersCopy[index].canEnroll = val;
      setTeachers(teachersCopy);
    }
    setValue(val);
  }
  return (
    <Select disabled={row.classTeacherFor.length === 0} name="permission" value={value} onValueChange={handleSelect}>
      <SelectTrigger className="border-none outline-transparent">
        <SelectValue placeholder="" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="Yes">Can Enroll</SelectItem>
          <SelectItem value="No">Cannot Enroll</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default EnrollmentOptions;
