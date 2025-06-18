"use client";

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { Warning2 } from "iconsax-react";
import { Calendar as CalendarIcon, ChevronDown, ChevronUp, Paperclip } from "lucide-react";
import React, { useState } from "react";
import DialogCloseX from "./AddUsers/DialogCloseX";

const ArchiveStaffRecordModal = ({ open, setOpen }: any) => {
  const [selectedReason, setSelectedReason] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [selectedDate, setSelectedDate] = useState<any>(null);

  const staffName = "Jacob Jones";

  const archiveReasons = [
    { value: "Staff Terminated", label: "Staff Terminated", dateLabel: "Provide Termination Date" },
    { value: "Staff Resigned", label: "Staff Resigned", dateLabel: "Provide Resignation Date" },
    { value: "Staff Retired", label: "Staff Retired", dateLabel: "Provide Retirement Date" },
    { value: "Duplicate Record", label: "Duplicate Record", dateLabel: null },
    { value: "Other Reason", label: "Other Reason", dateLabel: null },
  ];

  const handleReasonSelect = (reason: any) => {
    setSelectedReason(reason);
    setCustomReason("");
    setSelectedDate(null);
  };

  const handleCancel = () => {
    setSelectedReason("");
    setCustomReason("");
    setSelectedDate(null);
  };

  const handleArchive = () => {
    console.log("Archiving staff record:", {
      staffName,
      reason: selectedReason,
      date: selectedDate,
      customReason,
    });
    // Add your archive logic here
  };

  const selectedReasonObj = archiveReasons.find((r) => r.value === selectedReason);
  const showDateField = selectedReasonObj?.dateLabel;
  const showCustomReasonField = selectedReason === "Other Reason";

  const formatDate = (date: any) => {
    if (!date) return "";
    return format(date, "dd/MM/yy");
  };

  const handleDateChange = (date: any) => {
    setSelectedDate(date);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[550px]  bg-transparent gap-4 p-0 border-none shadow-none">
        <div className="flex justify-end ">
          <DialogCloseX />
        </div>
        <DialogTitle className="sr-only"> Archive Staff Records</DialogTitle>
        <div className="max-w-lg mx-auto bg-white p-6 rouned-md">
          {/* Header */}
          <div className="pb-6">
            <h2 className="text-xl font-semibold text-gray-900">Archive Staff Record</h2>
          </div>

          {/* Content */}
          <div className="space-y-6">
            {/* Warning Message */}
            <div className="bg-[#FBE4BB] p-4 rounded">
              <div className="flex items-start">
                <Warning2 color="#F8A60A" size={67} />
                <div className="ml-3">
                  <p className="text-sm text-gray-800">
                    You&apos;re about to archive <span className="font-semibold">{staffName}</span> record. Archived records will no
                    longer appear in active staff activities or reports, but will still be available under Archived Staff Records
                    for reference.
                  </p>
                </div>
              </div>
            </div>

            {/* Reason Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-600">
                Reason for {selectedReason ? "Archiving" : "archiving"}
              </label>
              <Select value={selectedReason} onValueChange={handleReasonSelect}>
                <SelectTrigger className="w-full px-4 py-3 h-auto border-gray-300 hover:border-gray-400 focus:ring-1 ">
                  <SelectValue placeholder="Select reason for wanting to archive staff record" />
                </SelectTrigger>
                <SelectContent>
                  {archiveReasons.map((reason) => (
                    <SelectItem key={reason.value} value={reason.value} className="hover:!bg-[#CFE5FC]">
                      {reason.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date Field */}
            {showDateField && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-600">{selectedReasonObj.dateLabel}</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal px-4 py-3 h-auto border-gray-300 hover:border-gray-400 focus:ring-1 "
                    >
                      <CalendarIcon className="mr-2 h-5 w-5 text-gray-400" />
                      {selectedDate ? formatDate(selectedDate) : "DD/MM/YY"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={selectedDate} onSelect={handleDateChange} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
            )}

            {/* Custom Reason Field */}
            {showCustomReasonField && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-600">Provide Reason for Archiving</label>
                <textarea
                  value={customReason}
                  onChange={(e) => setCustomReason(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1  hover:border-gray-400 transition-colors resize-none"
                  placeholder=""
                />
              </div>
            )}

            {/* Add Attachment */}
            {(showDateField || showCustomReasonField) && (
              <div>
                <button
                  type="button"
                  className="flex items-center text-[#094989] hover:text-blue-700 text-sm font-medium transition-colors"
                >
                  <Paperclip className="h-4 w-4 mr-1" />
                  Add Attachment
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end space-x-3 mt-8">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2  focus:ring-offset-2 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleArchive}
              disabled={!selectedReason}
              className="px-6 py-2 text-sm font-medium text-white bg-[#094989] border border-transparent rounded-md  focus:outline-none focus:ring-2  focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Archive Staff Record
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ArchiveStaffRecordModal;
