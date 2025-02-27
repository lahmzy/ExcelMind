import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import React from "react";
import { paymentHistoryData } from "../../classData";

const headers = ["Grade", "First Term", "Second Term", "Third Term"];

const PaymentTable = () => {
  return (
    <Table className="rounded-lg">
      <TableHeader className="bg-primary-light-blue-100">
        <TableRow>
          {headers.map((item, index) => (
            <TableHead className="text-grey-500 font-medium text-xs" key={index}>
              {item}
            </TableHead>
          ))}
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {paymentHistoryData.map((student, index) => (
          <TableRow key={index} className="items-center border-b-grey-300">
            <TableCell className="text-[#566676] font-medium text-xs">{student.grade}</TableCell>
            <TableCell>
              <span
                className={`inline-block px-2 py-[1px] rounded-sm font-medium text-[10px] ${student.firstTerm === "Paid" ? "text-primary-teal-300 bg-primary-teal-100" : student.firstTerm === "Pending" ? "text-[#F29E0D] bg-accent-yellow-100" : "text-accent-orange-200 bg-accent-orange-100"}`}
              >
                {student.firstTerm}
              </span>
            </TableCell>
            <TableCell>
              <span
                className={`inline-block rounded-sm px-2 py-[1px] font-medium text-[10px] ${student.secondTerm === "Paid" ? "text-primary-teal-300 bg-primary-teal-100" : student.secondTerm === "Pending" ? "text-[#F29E0D] bg-accent-yellow-100" : "text-accent-orange-200 bg-accent-orange-100"}`}
              >
                {student.secondTerm}
              </span>
            </TableCell>
            <TableCell>
              <span
                className={`inline-block px-2 py-[1px] rounded-sm font-medium text-[10px] ${student.thirdTerm === "Paid" ? "text-primary-teal-300 bg-primary-teal-100" : student.thirdTerm === "Pending" ? "text-[#F29E0D] bg-accent-yellow-100" : "text-accent-orange-200 bg-accent-orange-100"}`}
              >
                {student.thirdTerm}
              </span>
            </TableCell>
            <TableCell>
              <Button variant="ghost" className="text-grey-500 rounded-sm text-xs font-medium h-6 px-2 border border-grey-300">
                Message
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default PaymentTable;
