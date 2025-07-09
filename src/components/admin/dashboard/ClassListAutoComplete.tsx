"use client";

import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { cn } from "@/lib/utils";
import { Autocomplete, TextField } from "@mui/material";
import { SxProps, Theme } from "@mui/material/styles";
import { SystemStyleObject } from "@mui/system";
import { Loader } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

interface Props {
  name: string;
  placeholder?: string;
  className?: string;
  inputStyles?: SxProps<Theme>;
  tagClassName?: string;
  onFieldChange: (val: string[]) => void;
  defaultValues: string[];
}

const ClassListAutoComplete = ({ name, onFieldChange, inputStyles, placeholder, className, defaultValues }: Props) => {
  const { classLevels, isLoading, refetch } = useClassLevels();
  const [value, setValue] = useState<{ value: string; title: string }[]>([]);

  useEffect(() => {
    refetch();
  }, []);

  const classes = useMemo(() => {
    return (
      classLevels?.map((level) => ({
        value: level.id,
        title: level.className,
      })) ?? []
    );
  }, [classLevels]);

  // set existing values to state
  useEffect(() => {
    if (defaultValues?.length > 0 && classes.length > 0) {
      // if existing values length and class length are the same use 'all items' instead
      if (defaultValues.length === classes.length) {
        setValue([{ title: "All", value: "all items" }]);
        return;
      }
      setValue(() => {
        const valuesWithTitle = defaultValues.map((defVal) => classes.find((item) => item.value === defVal));
        return valuesWithTitle.filter((item): item is { value: string; title: string } => item !== undefined);
      });
    }
  }, [defaultValues, classes]);

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1">
        {isLoading ? (
          <Loader className="animate-spin" />
        ) : (
          <Autocomplete
            multiple
            disableCloseOnSelect
            id={name}
            options={value.find((item) => item.value === "all items") ? [] : [{ title: "All", value: "all items" }, ...classes]}
            getOptionKey={(option) => option.value}
            getOptionLabel={(option) => option.title?.split("_").join(" ")}
            filterSelectedOptions
            isOptionEqualToValue={(option, value) => option.value === value?.value}
            onChange={(_, val) => {
              if (val.find((item) => item.value === "all items")) {
                setValue(val);
                const allClasses = classes.filter((item) => item.value !== "all items");
                const idsOnly = allClasses.flatMap((value) => value.value);
                onFieldChange(idsOnly);
              } else {
                setValue(val);
                const idsOnly = val.flatMap((value) => value.value);
                onFieldChange(idsOnly);
              }
            }}
            value={value}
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
        )}
      </div>
    </div>
  );
};

export default ClassListAutoComplete;
