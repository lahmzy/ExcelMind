"use client";

import { FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { Autocomplete, TextField } from "@mui/material";
import { SxProps, Theme } from "@mui/material/styles";
import { SystemStyleObject } from "@mui/system";
import { Control, FieldValues, Path } from "react-hook-form";

interface Props<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  placeholder?: string;
  control: Control<T>;
  type?: string;
  className?: string;
  inputStyles?: SxProps<Theme>;
  tagClassName?: string;
  data: { title: string; value: string; [key: string]: string | number }[];
}

const AutoComplete = <T extends FieldValues>({
  name,
  inputStyles,
  tagClassName,
  data,
  label,
  placeholder,
  control,
  className,
}: Props<T>) => {
  return (
    <div className="h-full flex flex-col">
      {label && <p className="mb-2 font-medium text-xs lg:text-sm text-gray-500">{label}</p>}
      <div className="flex-1">
        <FormField
          control={control}
          name={name}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Autocomplete
                  multiple
                  id={name}
                  options={data}
                  getOptionLabel={(option) => option.title}
                  filterSelectedOptions
                  isOptionEqualToValue={(option, value) => option.value === value?.value}
                  onChange={(_, val) => {
                    field.onChange(val);
                  }}
                  value={field.value}
                  disablePortal
                  className="h-full"
                  sx={{
                    "& .MuiInputBase-root": {
                      height: "100%",
                    },
                  }}
                  // renderTags={(value, getTagProps) =>
                  //   value.map((option, index) => (
                  //     <p
                  //       {...getTagProps({ index })}
                  //       key={index}
                  //       className={cn(
                  //         "bg-[#F48C0633] border border-[#F48C06] rounded-[100px] px-2 py-1 text-xs text-black flex items-center gap-2 mx-1",
                  //         tagClassName,
                  //       )}
                  //     >
                  //       {option.title}
                  //       <button
                  //         type="button"
                  //         onClick={() => {
                  //           const newValue = field.value?.filter((_: unknown, i: number) => i !== index);
                  //           field.onChange(newValue);
                  //         }}
                  //         className="text-[#506375] "
                  //       >
                  //         &times;
                  //       </button>
                  //     </p>
                  //   ))
                  // }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label=""
                      placeholder={placeholder}
                      sx={{
                        padding: 0,
                        "& .MuiOutlinedInput-root": {
                          border: "1px solid #dbe5f0",
                          padding: 0,
                          paddingInline: "20px",
                          outline: "none",
                          "& input": {
                            color: "#8999a9",
                            fontSize: "14px",

                            ...inputStyles,
                            "&::placeholder": {
                              color: "#8999a9",
                              fontSize: "14px",
                              fontWeight: "500",
                              opacity: 1,
                            },
                          } as SystemStyleObject<Theme>,

                          "&.Mui-focused": {
                            backgroundColor: "white",
                          },

                          "& .MuiOutlinedInput-notchedOutline": {
                            border: "none",
                          },
                        } as SystemStyleObject<Theme>,
                      }}
                      className={cn("placeholder:text-grey-400 rounded-[5px]", className)}
                    />
                  )}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
};

export default AutoComplete;
