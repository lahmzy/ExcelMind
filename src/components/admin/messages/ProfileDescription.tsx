import React, { FC } from "react";
import { Profile } from "iconsax-react";

interface ProfileDescriptionProps {
  role: "parent" | "student" | "teacher";
  description: string | { name: string; class: string }[];
}

const ProfileDescription: FC<ProfileDescriptionProps> = ({ role, description }) => {
  return (
    <div className="px-4 py-3 bg-grey-100 rounded-[5px] flex flex-col gap-2 mt-4">
      <p className="flex items-center gap-1">
        <Profile  size={14} color="#5FAEDF" />
        {role === "parent" ? (
          <span className="inline-block text-xs font-medium text-grey-500">{role} to</span>
        ) : role === "teacher" ?  <span className="inline-block text-xs font-medium text-grey-500">Class Teaching</span> : (
          <span className="inline-block text-xs font-medium text-grey-500">{role} of</span>
        )}
      </p>
      <div>
        {Array.isArray(description) ? (
          // Render as an array (for parents or teachers)
          <div className="flex item-center gap-2">
            {description.map((item, index) => (
              <p key={index} className="text-foreground font-medium text-xs border-r border-r-grey-200 pr-2 last:border-r-0">
                {item.name} - {item.class}
              </p>
            ))}
          </div>
        ) : (
          // Render as a string (for students)
          <p className="text-foreground font-medium text-xs border-r border-r-grey-200 pr-2 last:border-r-0">{description}</p>
        )}
      </div>
    </div>
  );
};

export default ProfileDescription;
