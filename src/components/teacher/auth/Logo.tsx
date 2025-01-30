import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import React from "react";

const Logo = () => {
	// fetch school logo
	return (
		<div className="space-y-7">
			<Image
				src="/logo.svg"
				alt="logo"
				width={231.21}
				height={45}
				className="w-[231.21px] h-[45px]"
			/>
			<Badge className="hover:bg-primary-blue-200 bg-primary-blue-200 text-white rounded-[2px] py-[6px] px-[14px] font-medium text-sm">
				Teacher
			</Badge>
		</div>
	);
};

export default Logo;
