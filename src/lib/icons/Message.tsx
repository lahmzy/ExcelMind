import React from "react";

const Message = ({ color }: { color?: string }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-5"
    >
      <path
        d="M10.6666 1.33594H5.33325C2.66659 1.33594 1.33325 2.66927 1.33325 5.33594V14.0026C1.33325 14.3693 1.63325 14.6693 1.99992 14.6693H10.6666C13.3333 14.6693 14.6666 13.3359 14.6666 10.6693V5.33594C14.6666 2.66927 13.3333 1.33594 10.6666 1.33594Z"
        stroke={color ?? "#EB6449"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M4.66675 6.33594H11.3334"
        stroke={color ?? "#EB6449"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M4.66675 9.67188H9.33341"
        stroke={color ?? "#EB6449"}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default Message;
