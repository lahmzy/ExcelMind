"use client";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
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
  disabled?: boolean;
  disableCloseOnSelect?: boolean;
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
  disabled,
  disableCloseOnSelect = false,
}: Props<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="h-full flex flex-col">
          {label && <FormLabel className="font-medium text-xs lg:text-sm text-gray-500">{label}</FormLabel>}
          <FormControl>
            <div className="flex-1">
              <Autocomplete
                multiple
                disableCloseOnSelect={disableCloseOnSelect}
                disabled={disabled}
                id={name}
                options={data}
                getOptionLabel={(option) => option.title}
                filterSelectedOptions
                isOptionEqualToValue={(option, value) => option.value === value?.value}
                onChange={(_, val) => {
                  if (val.find((item) => item.value === "all items")) {
                    val = data.filter((item) => item.value !== "all items");
                    field.onChange(val);
                  } else {
                    field.onChange(val);
                  }
                }}
                value={field.value}
                disablePortal
                className="flex-1"
                sx={{
                  "&.MuiAutocomplete-root": {
                    height: "100%",
                    "& .MuiInputBase-root": {
                      height: "100%",
                    },
                    "& .MuiOutlinedInput-root": {
                      paddingTop: "0 !important",
                    },
                  },
                  "& .MuiFormControl-root": {
                    height: "100%",
                    "& .MuiFormControl-fullWidth": {
                      height: "100%",
                    },
                    "& .MuiTextField-root": {
                      height: "100%",
                    },
                  },
                }}
                style={{
                  height: "100%",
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
                        height: "100%",
                        border: "1px solid #dbe5f0",
                        padding: "0 !important",
                        paddingInline: "16px !important",
                        outline: "none",
                        "& input": {
                          fontSize: "14px",
                          padding: "8px !important",
                          color: "#302f37",
                          "@media (min-width: 1024px)": {
                            paddingBlock: "12px !important",
                            paddingInline: "5px !important",
                          },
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
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default AutoComplete;
