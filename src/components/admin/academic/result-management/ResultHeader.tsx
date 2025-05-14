"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import useTermSession from "@/store/attendance-store";
import { ArrowLeft } from "iconsax-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const ResultHeader = ({ title }: { title: string }) => {
  const router = useRouter();

  const { setTerm, term } = useTermSession();
  const { terms: schoolTerm } = useTerms();

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      setTerm({ termId: schoolTerm[0].id, termLabel: schoolTerm[0].name });
    }
  }, [schoolTerm, setTerm]);

  return (
    <div className="flex justify-between items-center">
      <div className="flex-center gap-5">
        <button
          onClick={() => router.back()}
          type="button"
          className="bg-white rounded-[50%] size-10 lg:size-12 flex-center border border-gray-200"
        >
          <ArrowLeft className="w-4 lg:w-6" size={20} color="#292D32" />
        </button>

        <span className="hidden text-black text-2xl tracking-[0%] lg:block font-semibold">{title}</span>
      </div>
      <div>
        <div className="w-fit">
          <Select
            onValueChange={(value) => {
              const selectedTerm = schoolTerm.find((term) => term.id === value);
              if (selectedTerm) {
                setTerm({ termId: selectedTerm.id, termLabel: selectedTerm.name });
              }
            }}
            defaultValue={term.termId}
          >
            <SelectTrigger className="w-[180px] bg-grey-100 text-em-black font-medium text-xs">
              <SelectValue className="text-em-black font-medium text-xs" placeholder="Select a term" />
            </SelectTrigger>
            <SelectContent className="bg-grey-100">
              {schoolTerm?.map((item, index) => (
                <SelectItem className="text-em-black font-medium text-xs" key={index} value={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default ResultHeader;
