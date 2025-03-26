import { cn } from "@/lib/utils";

interface Props extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options?: { value: string; label: string }[];
  labelClassName?: string;
  wrapperClassName?: string;
  withArms?: { title: string; classId: string; armTitle: string; armId: string }[];
}

const CustomSelect = ({ label, options, labelClassName, wrapperClassName, withArms, ...rest }: Props) => {
  return (
    <div className={cn("rounded-[100px] flex gap-3 items-center border border-grey-200 pl-2", wrapperClassName)}>
      <p className={cn("font-medium flex-1 text-xs text-grey-400", labelClassName)}>{label}</p>
      <select name="status" id="status" className="rounded-[100px] bg-grey-100 p-2 font-medium text-xs text-black" {...rest}>
        {withArms
          ? withArms.map((item,index) => (
            <option key={index} value={item.classId}>
                {item.armTitle}
            </option>
          ))
          : options?.map((item) => (
              <option  key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
      </select>
    </div>
  );
};

export default CustomSelect;
