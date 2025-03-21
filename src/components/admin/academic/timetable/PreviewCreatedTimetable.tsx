import CustomSelect from "@/components/select/CustomSelect";

const days = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const periods = [
  { period: "8:00 AM - 8:40 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "8:40 AM - 9:20 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "9:20 AM - 10:00 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "10:00 AM - 10:40 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "10:40 AM - 11:20 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "11:20 AM - 12:00 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "12:00 PM - 12:40 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "12:40 PM - 1:20 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "1:20 PM - 2:00 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "2:00 PM - 2:40 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "2:40 PM - 3:20 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "3:20 PM - 4:00 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
];

const PreviewCreatedTimetable = () => {
  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <CustomSelect label="Class: JSS 1" options={[{ label: "Gold", value: "gold" }]} />
      </div>
      <div className="rounded-[10px] bg-white py-6">
        <div className="grid grid-cols-6 bg-[#FBFDFE] rounded-[10px]">
          {days.map((day, i) => (
            <div className="py-3" key={i}>
              <p className="text-center  font-bold text-sm uppercase text-black">{day}</p>
            </div>
          ))}
        </div>
        {periods.map((period) => (
          <div className="bg-[#FBFDFE] grid grid-cols-6" key={period.period}>
            <div className="py-3 flex items-center justify-center">
              <p className="text-center font-bold text-sm text-black">{period.period}</p>
            </div>
            <div className="py-3 bg-white px-4">
              <TeacherSubjectSelector />
            </div>
            <div className="py-3 bg-white px-4">
              <TeacherSubjectSelector />
            </div>
            <div className="py-3 bg-white px-4">
              <TeacherSubjectSelector />
            </div>
            <div className="py-3 bg-white px-4">
              <TeacherSubjectSelector />
            </div>
            <div className="py-3 bg-white px-4">
              <TeacherSubjectSelector />
            </div>
          </div>
        ))}
        <div className=""></div>
      </div>
    </div>
  );
};

export default PreviewCreatedTimetable;

function TeacherSubjectSelector() {
  return (
    <div className="border-[0.5px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2">
      <p className="font-bold text-sm text-black border-none">Mathematics</p>
      <p className="text-xs text-grey-500 w-fit border-[#F2F5F899]">Ayra Star</p>
    </div>
  );
}
