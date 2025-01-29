import PasswordResetOTP from "@/components/account-access/PasswordResetOTP";
import BackButton from "@/components/BackButton";
import Header from "@/components/signup/Header";
import React from "react";

const Page = () => {
	return (
		<div className="relative">
			<div className="md:absolute left-0 top-0 max-w-[427px] mx-auto mb-6">
				<BackButton />
			</div>
			<div className="max-w-[427px] lg:max-w-[546px] w-full mx-auto bg-white p-6 lg:p-8 rounded-[10px]">
				<Header />
				<div className="">
					<div className="mt-8 lg:mt-12">
						<PasswordResetOTP />
					</div>
				</div>
			</div>
		</div>
	);
};

export default Page;
