import Image from "next/image";
import { FC } from "react";
import adminSignature from "../../../../../../public/images/teacherSignature.png";

interface PrincipalRemarkProp {
  adminRemarks?: string;
  adminSignatureUrl?: string;
}

const PrincipalRemark: FC<PrincipalRemarkProp> = ({ adminRemarks, adminSignatureUrl }) => {
  return (
    <div className="bg-background border border-grey-200 lg:w-[480px] h-[252px] rounded-lg pt-3 pb-8">
      <h3 className="border-b bg-[#FBFCFE] border-b-grey-300 text-sm font-medium text-em-black px-4 py-2">Principal’s Remark</h3>
      <main className="px-4 flex flex-col gap-4 pt-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-grey-500">Remark</label>
          <textarea
            className="bg-[#FBFCFE] h-11 focus:outline-none px-3 py-[14px] rounded-[5px]"
            placeholder="A very well behaved"
            disabled
            value={adminRemarks ?? ""}
          />
        </div>
        <div className="flex flex-col gap-1">
          {/* eslint-disable-next-line react/no-unescaped-entities */}
          <label className="text-sm font-medium text-grey-500">Principal&apos;s Signature</label>
          <p className="px-3 py-[14px]">
            <Image
              className="w-[89.9px] h-[17.99px] object-cover"
              alt="teahcers signature"
              width={90}
              height={18}
              src={adminSignatureUrl || adminSignature}
            />
          </p>
        </div>
      </main>
    </div>
  );
};

export default PrincipalRemark;
