import React from "react";
import Image from "next/image";
import ResendEmail from "./ResendEmail";
import useAdminAuthStore from "@/store/admin-auth-store";
import { Button } from "@/components/ui/button";

const ConfirmEmail = () => {
	const { updateStep, resetUser } = useAdminAuthStore();
	return (
		<div>
			<div className="bg-grey-100 rounded-[5px] py-2 px-4 flex justify-between items-center mb-4 lg:mb-6">
				<span className="text-xs lg:text-sm font-medium text-black">
					Wrong email
				</span>
				<Button
					variant="link"
					onClick={() => {
						updateStep(0);
						resetUser();
					}}
					className="py-0 h-auto text-primary-blue-200 text-xs lg:text-sm"
				>
					Change
				</Button>
			</div>
			<div className=" space-y-4 text-center">
				<Image
					src="/icons/mail.svg"
					alt="mail icon"
					width={29.93}
					height={22.18}
					className="w-[29.93px] h-[22.18px] mx-auto"
				/>
				<p className="text-base lg:text-lg leading-[21.6px] lg:leading-[24.3px] text-black text-center">
					Check your email -{" "}
					<span className="font-bold">Heyteacher@edulyn.com</span> for the next
					step to access the dashboard
				</p>
			</div>
			<div className="mt-6">
				<ResendEmail />
			</div>
		</div>
	);
};

export default ConfirmEmail;
