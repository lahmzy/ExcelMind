import Image from "next/image";
import React from "react";

const Footnote = () => {
	return (
		<div>
			<div className="flex items-center">
				<p className="font-semibold text-[9.44px] text-black leading-[12.85px]">
					Powered by{" "}
				</p>
				<Image
					src="/logo-dark.svg"
					alt="excel mind logo"
					width={63.77}
					height={12}
					className="w-[63.77px] h-[12px]"
				/>
			</div>
			<hr className="mt-1 mb-[14px]" />
			<p className="text-[10px] font-medium text-black leading-[13.5px]">
				For support, contact info@excelmind.org or call 08134504663
			</p>
		</div>
	);
};

export default Footnote;
