import { cn } from "@/lib/utils";

interface Props extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  labelClassName?: string;
  wrapperClassName?: string;
}

const CustomSelect = ({ label, options, name, onChange, labelClassName, wrapperClassName, ...rest }: Props) => {
  return (
    <div className={cn("rounded-[100px] flex gap-3 items-center border border-grey-200 pl-2", wrapperClassName)}>
      <p className={cn("font-medium flex-1 text-xs text-grey-400 mb-0", labelClassName)}>{label}</p>
      <select
        onChange={onChange}
        name={name}
        id="status"
        className="rounded-[100px] bg-grey-100 p-2 font-medium text-xs text-black"
        {...rest}
      >
        {options?.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CustomSelect;
