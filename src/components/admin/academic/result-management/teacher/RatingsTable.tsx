import React, { FC } from "react";

interface RatingsTableProp {
  attributeName: string;
  subCategories: string[];
  onChange: (category: string, opt: number) => void;
  ratings: Record<string, number | null>;
}

const RatingsTable: FC<RatingsTableProp> = ({ attributeName, subCategories, onChange, ratings }) => {
  const ratingOptions = [1, 2, 3, 4, 5];

  return (
    <div className="lg:max-w-[476px] bg-background pl-2 grow rounded-sm">
      <table className="w-full rounded-sm">
        <thead>
          <tr className="border-b border-b-grey-200">
            <th className="text-left">{attributeName}</th>
            {ratingOptions.map((opt) => (
              <th className="w-[48px] border-r-grey-200 border-r py-1 border-l border-l-grey-200" key={opt}>
                {opt}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {subCategories.map((subcategory) => (
            <tr key={subcategory} className="border-b border-b-grey-200">
              <td className="py-[5px]">{subcategory}</td>
              {ratingOptions.map((opt) => (
                <td
                  key={opt}
                  style={{ cursor: "pointer", textAlign: "center" }}
                  onClick={() => onChange(subcategory, opt)}
                  className="border-r-grey-200 border-r py-1 border-l border-l-grey-200"
                >
                  {ratings[subcategory] === opt ? "✔" : ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RatingsTable;
