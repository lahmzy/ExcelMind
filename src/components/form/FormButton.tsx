import React from "react";
import { Button, ButtonProps } from "../ui/button";

const FormButton = ({ children, ...rest }: ButtonProps) => {
	return (
		<Button
			{...rest}
			className="py-[14px] w-full h-auto text-base font-medium text-white bg-[#094989]"
		>
			{children}
		</Button>
	);
};

export default FormButton;
