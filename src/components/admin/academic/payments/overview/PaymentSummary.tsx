import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import PaymentDonut from "./PaymentDonut";

const data = [
  { name: "Received", value: 70, color: "#298ECE" },
  { name: "Outstanding", value: 30, color: "#0E3147" },
];

const PaymentSummary = () => {
  return (
    <Card className="border border-grey-100 shadow-[#DBE5F066] shadow-lg rounded-[10px]">
      <CardHeader>
        <div className="flex gap-3 items-center mb-[15px]">
          <Image src="/icons/money-received.svg" alt="money" width={24} height={24} />
          <span className="font-bold text-black text-base">Payment Summary</span>
        </div>
        <hr />
      </CardHeader>
      <CardContent>
        <div className="flex xl:divide-x flex-wrap justify-between gap-6 xl:gap-0">
          <div className="flex-1 xl:pr-12">
            <PaymentDonut centeredLabel="Mandatory Fees" data={data} />
          </div>
          <div className="flex-1 xl:pl-12">
            <PaymentDonut centeredLabel="Optional Fees" data={data} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PaymentSummary;
