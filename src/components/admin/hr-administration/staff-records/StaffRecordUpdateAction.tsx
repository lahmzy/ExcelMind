"use client";

import { FormType } from "@/app/(users)/admin/(protected)/(full-width)/hr-administration/staff-record/manual-staff-data/page";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import Modal from "@/components/modal/Modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ArrowRight, Copy, DocumentUpload } from "iconsax-react";
import { Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";

const tabs = [
  { title: "Basic Information", id: "basic_information" },
  { title: "Work Details", id: "work_details" },
  { title: "Qualification & Experience", id: "qualifications" },
  { title: "Salary Details", id: "salary" },
];

const StaffRecordUpdateAction = ({ index }: { index: number }) => {
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resumeInputRef: any = useRef(null);
  const form = useFormContext<FormType>();
  const [resumeFile, setResumeFile] = useState<any>(null);
  const [activeSection, setActiveSection] = useState("basic_information");

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    tabs.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      tabs.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  console.log({ activeSection });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setActiveSection(sectionId);
  };

  const handleImageUpload = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const onResumeFileChange = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      setResumeFile(file);
    }
  };

  const onRemoveResumeFile = () => {
    setResumeFile(null);
    if (resumeInputRef.current) {
      resumeInputRef.current.value = "";
    }
  };

  const triggerResumeUpload = () => {
    resumeInputRef.current?.click();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          type="button"
          size="sm"
          disabled={!form.getValues().staff[index].fullName}
          className="text-error-red rounded-[5px]"
        >
          Complete Details <ArrowRight size={12} color="red" />
        </Button>
      </DialogTrigger>
      <Modal
        contentProps={{
          className: "w-[80%] max-w-[1200px]",
        }}
        cardClassName=""
      >
        <DialogTitle className="sr-only"> Manual Update Staff Records</DialogTitle>
        <div className="bg-white rounded-lg px-5 pb-6 ">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b mb-5 border-gray-200">
            <h1 className="text-xl font-semibold text-gray-900">Staff Details</h1>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setOpen(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </Button>
              <button
                // onClick={handleSave}
                className="px-6 py-2 bg-[#094989] text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Save Staff Details
              </button>
            </div>
          </div>

          <div className="flex gap-5">
            {/* Sidebar */}
            <div className="w-64 bg-gray-50 h-fit sticky top-0">
              <div className="p-4">
                {tabs.map((tab) => (
                  <div key={tab.id}>
                    <button
                      onClick={() => scrollToSection(tab.id)}
                      className={`w-full text-left p-2 transition-colors hover:bg-gray-100 ${
                        activeSection === tab.id ? "text-blue-700 font-semibold border-l-2 border-blue-600" : "text-gray-600"
                      }`}
                    >
                      {tab.title}
                    </button>
                    <hr className="my-2" />
                  </div>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              <div className="space-y-6">
                {/* BASIC INFORMATION*/}
                <div>
                  <Card className="w-full max-w-4xl mx-auto bg-[#FBFDFE] border border-gray-200">
                    <CardContent className="p-8">
                      {/* Header Section */}
                      <div className="flex items-start gap-6 mb-8" id="basic_information">
                        <div className="flex flex-col items-center gap-3">
                          {selectedImage ? (
                            <div className="relative ">
                              <img
                                src={selectedImage}
                                alt="Staff profile"
                                className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
                              />
                              <button
                                onClick={handleRemoveImage}
                                className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white border-2 border-white shadow-sm transition-colors"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-200">
                              <div className="w-16 h-16 rounded-full"></div>
                            </div>
                          )}

                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            accept="image/*"
                            className="hidden"
                          />

                          <Button
                            variant="outline"
                            size="sm"
                            className="text-xs text-[#094989] border-none"
                            onClick={handleUploadClick}
                          >
                            <Upload className="w-3 h-3 mr-1" />
                            {selectedImage ? "Replace" : "Upload Staff Image"}
                          </Button>
                        </div>

                        <div className="flex-1">
                          <h1 className="text-2xl font-semibold text-gray-900 mb-1">
                            {form.getValues()?.staff[index].fullName || ""}
                          </h1>
                          <div className="flex  gap-1 cursor-pointer">
                            <p className="text-gray-600 mb-2">{form.getValues()?.staff[index].email} </p>
                            <Copy size={14} />
                          </div>

                          <div className="flex gap-4 text-sm">
                            <span className="text-gray-500">EM/2019/098</span>
                            <span className="text-blue-600 font-medium">{form.getValues()?.staff[index].department || ""}</span>
                          </div>
                        </div>
                      </div>

                      {/* Personal Details Grid */}
                      <div className="flex gap-6 mb-8">
                        <div className="flex-1 min-w-[106px]">
                          <SelectField
                            label="Gender"
                            className="h-[38px]"
                            control={form.control}
                            name={`staff.${index}.gender`}
                            options={[
                              {
                                label: "Male",
                                value: "MALE",
                              },
                              {
                                label: "Female",
                                value: "FEMALE",
                              },
                              {
                                label: "Other",
                                value: "OTHER",
                              },
                            ]}
                          />
                        </div>

                        <div className="flex-1 min-w-[106px]">
                          <InputField
                            label="Date of Birth"
                            control={form.control}
                            name={`staff.${index}.dateOfBirth`}
                            type="date"
                            className="h-[38px]"
                          />
                          {/* <Input
                            type="date"
                            value={formData.dateOfBirth}
                            onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                            className="h-[52px]"
                          /> */}
                        </div>

                        <div className="flex-1 min-w-[106px]">
                          <SelectField
                            label="Marital Status"
                            control={form.control}
                            name={`staff.${index}.maritalStatus`}
                            options={[
                              {
                                label: "Single",
                                value: "SINGLE",
                              },
                              {
                                label: "Married",
                                value: "MARRIED",
                              },
                              {
                                label: "Divorced",
                                value: "DIVORCED",
                              },
                              {
                                label: "Widowed",
                                value: "WIDOWED",
                              },
                            ]}
                            className="h-[38px]"
                          />
                        </div>

                        <div className="flex-1 min-w-[106px]">
                          <InputField
                            type="tel"
                            control={form.control}
                            name={`staff.${index}.phoneNumber`}
                            placeholder="Enter phone number"
                            label="Contact Details"
                            className="h-[38px]"
                          />
                        </div>
                      </div>

                      {/* Home Address */}
                      <div className="mb-8">
                        <InputField
                          placeholder="Home Address"
                          control={form.control}
                          label="Home Address"
                          name={`staff.${index}.address`}
                        />
                      </div>

                      {/* Next of Kin Details */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-4">Next of Kin Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <InputField placeholder="Relationship" control={form.control} name={`staff.${index}.nokRelationShip`} />
                          <InputField placeholder="Name" control={form.control} name={`staff.${index}.nokName`} />
                          <InputField placeholder="Phone number" control={form.control} name={`staff.${index}.nokPhoneNumber`} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* WORK DETAILS */}
                <div id="work_details">
                  <Card className="w-full max-w-4xl mx-auto bg-[#FBFDFE] border border-gray-200">
                    <CardContent className="p-8 space-y-5">
                      {/* Employment Start Date */}
                      <div>
                        <InputField
                          label="Employment Start Date"
                          type="date"
                          placeholder="Feb 24, 2022"
                          control={form.control}
                          name={`staff.${index}.employmentStartDate`}
                        />
                      </div>

                      {/* Employment Type */}
                      <div>
                        <SelectField
                          label="Employment Type"
                          control={form.control}
                          name={`staff.${index}.employmentType`}
                          options={[
                            {
                              label: "Full-Time Staff",
                              value: "FULL_TIME",
                            },
                            {
                              label: "Part-Time Staff",
                              value: "PART_TIME",
                            },
                            {
                              label: "Contract Staff",
                              value: "CONTRACT",
                            },
                            {
                              label: "Temporary Staff",
                              value: "TEMPORARY",
                            },
                          ]}
                        />
                      </div>

                      {/* Department */}
                      <div>
                        <SelectField label="Department" control={form.control} name={`staff.${index}.department`} options={[]} />
                      </div>

                      {/* should be for teachers  only*/}
                      {/* Assigned Classes */}
                      {/* <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Assigned Classes</h3>
                        <div className="flex flex-wrap gap-2 bg-white py-2 border p-3 rounded-sm min-h-[52px]">
                          <span className="px-4 bg-[#24B7C933] flex items-center rounded-full text-[10px] font-medium border-[2px] border-[#24B7C9]">
                            JSS 1 - GOLD
                          </span>
                        </div>
                      </div> */}

                      {/* Assigned Subject */}
                      {/* <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Assigned Subject</h3>
                        <div className="flex flex-wrap gap-2 bg-white py-2 border p-3 rounded-sm min-h-[52px]">
                          <span className="px-4 bg-[#24B7C933] flex items-center rounded-full text-[10px] font-medium border-[2px] border-[#24B7C9]">
                            Mathematics
                          </span>
                        </div>
                      </div> */}
                    </CardContent>
                  </Card>
                </div>

                {/* QUALIFICATION AND EXPERIENCE */}
                <div id="qualifications">
                  <Card className="w-full max-w-4xl mx-auto bg-[#FBFDFE] border border-gray-200">
                    <CardContent className="p-8 space-y-5">
                      {/* Highest Education Level */}
                      <div>
                        <InputField
                          label="Highest Education Level"
                          placeholder="Higher National Diploma (HND)"
                          control={form.control}
                          name={`staff.${index}.educationLevel`}
                        />
                      </div>

                      {/* Class of Degree */}
                      <div>
                        <InputField
                          label="Class of Degree"
                          placeholder="Distinction"
                          control={form.control}
                          name={`staff.${index}.classOfDegree`}
                        />
                      </div>

                      {/* Institution Attended */}
                      <div>
                        <InputField
                          label="Institution Attended"
                          placeholder="institution"
                          control={form.control}
                          name={`staff.${index}.institution`}
                        />
                      </div>

                      {/* Staff Resume */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Staff Resume</h3>

                        {/* Hidden file input */}
                        <input
                          ref={resumeInputRef}
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={onResumeFileChange}
                          className="hidden"
                        />

                        {/* Upload button or file display */}
                        {!resumeFile ? (
                          <button
                            onClick={triggerResumeUpload}
                            className="flex items-center gap-2 px-4 py-2 text-blue-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <DocumentUpload color="#094989" className="w-4 h-4" />
                            <span className="text-sm font-medium text-[#094989]">Upload Resume</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-2 px-4 py-2 text-blue-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors w-fit">
                            <div className="flex items-center gap-2">
                              <DocumentUpload color="#094989" className="w-4 h-4" />
                              <span className="text-sm font-medium text-gray-700 truncate max-w-xs">{resumeFile.name}</span>
                            </div>
                            <button
                              onClick={onRemoveResumeFile}
                              className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                              title="Remove file"
                            >
                              <X className="w-4 h-4 text-gray-500 hover:text-red-500" />
                            </button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* SALARY DETAILS */}
                <div id="salary">
                  <Card className="w-full max-w-4xl mx-auto bg-[#FBFDFE] border border-gray-200">
                    <CardContent className="p-8 space-y-5">
                      {/* Salary */}
                      <div>
                        <InputField control={form.control} name={`staff.${index}.salary`} label="Salary" />
                      </div>

                      {/* Bank Details */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-4">Bank Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <InputField placeholder="Bank Name" control={form.control} name={`staff.${index}.bankName`} />
                          <InputField placeholder="Account Number" control={form.control} name={`staff.${index}.accountNumber`} />
                          <InputField placeholder="Account Name" control={form.control} name={`staff.${index}.accountName`} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <SuccessModal open={openSuccess} setOpen={setOpenSuccess} />
        <ManualStaffDetailsModal open={open} setOpen={setOpen} onSuccess={openSuccess} setSuccess={setOpenSuccess} />
        <FailedModal open={openFailed} setOpen={setOpenFailed} /> */}
      </Modal>
    </Dialog>
  );
};
export default StaffRecordUpdateAction;
