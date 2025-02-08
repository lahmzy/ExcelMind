import { Control, FieldValues, Path } from "react-hook-form";

export interface InputFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  placeholder?: string;
  control: Control<T>;
  type?: string;
  className?: string;
  labelClassName?: string;
}
