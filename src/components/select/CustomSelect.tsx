interface Props {
  label: string;
  options: { value: string; label: string }[];
}

const CustomSelect = ({ label, options }: Props) => {
  return (
    <div className="rounded-[100px] flex gap-3 items-center border border-grey-200 pl-2">
      <span className="font-medium text-xs text-grey-400">{label}</span>
      <select name="status" id="status" className="rounded-[100px] bg-grey-100 p-2 font-medium text-xs text-black">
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
