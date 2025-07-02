"use client";

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DocumentUpload, People } from "iconsax-react";
import { Copy, Upload, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";
import { z } from "zod";
import DialogCloseX from "./AddUsers/DialogCloseX";

const FormSchema = z.object({
  staff: z.array(
    z.object({
      accountNumber: z.string(),
      address: z.string(),
      bankName: z.string(),
      dateOfBirth: z.string(),
      educationLevel: z.string(),
      email: z.string(),
      employmentStartDate: z.string(),
      employmentType: z.string(),
      fullName: z.string(),
      gender: z.enum(["FEMALE", "MALE", "OTHER"]),
      institution: z.string(),
      jobRole: z.string(),
      maritalStatus: z.string(),
      phoneNumber: z.string(),
      salary: z.string(),
    }),
  ),
});

type FormType = z.infer<typeof FormSchema>;

const ManualStaffDetailsModal = ({ onCancel, onSave, open, setOpen }: any) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("Basic Information");
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [resumeFile, setResumeFile] = useState<any>(null);
  const resumeInputRef: any = useRef(null);
  const educationSectionRef = useRef(null);

  // Create refs for each section
  const basicInfoRef = useRef<HTMLDivElement>(null);
  const workDetailsRef = useRef<HTMLDivElement>(null);
  const qualificationRef = useRef<HTMLDivElement>(null);
  const salaryDetailsRef = useRef<HTMLDivElement>(null);

  // Form state
  const [formData, setFormData] = useState({
    gender: "male",
    dateOfBirth: "1990-04-15", // Default date in YYYY-MM-DD format
    maritalStatus: "Married",
    contactDetails: "08123222939",
    employmentType: "Full-Time Staff",
    department: "Academic",
    // ... other fields
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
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

  const tabs = ["Basic Information", "Work Details", "Qualification & Experience", "Salary Details"];

  // Map tabs to their refs for easier handling
  const sectionRefs: any = {
    "Basic Information": basicInfoRef,
    "Work Details": workDetailsRef,
    "Qualification & Experience": qualificationRef,
    "Salary Details": salaryDetailsRef,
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

  // Improved scroll detection function
  const handleScroll = useCallback(() => {
    // Don't update active tab if user is manually scrolling via click
    if (isScrolling || !scrollContainerRef.current) return;

    const scrollContainer = scrollContainerRef.current;
    const scrollTop = scrollContainer.scrollTop;
    const containerHeight = scrollContainer.clientHeight;
    const scrollBottom = scrollTop + containerHeight;

    // Get positions of all sections relative to the scroll container
    const sectionPositions = tabs
      .map((tab) => {
        const ref = sectionRefs[tab];
        if (ref.current && scrollContainer) {
          const sectionTop = ref.current.offsetTop;
          const sectionHeight = ref.current.offsetHeight;
          return {
            tab,
            top: sectionTop,
            bottom: sectionTop + sectionHeight,
            height: sectionHeight,
          };
        }
        return { tab, top: 0, bottom: 0, height: 0 };
      })
      .filter((section) => section.height > 0); // Filter out sections with no height

    if (sectionPositions.length === 0) return;

    let activeSection = tabs[0]; // Default to first section

    // Check if we're near the bottom of the scroll container
    const isNearBottom = scrollBottom >= scrollContainer.scrollHeight - 50; // 50px threshold

    if (isNearBottom) {
      // If near bottom, activate the last section
      activeSection = sectionPositions[sectionPositions.length - 1].tab;
    } else {
      // Find the section that is most visible in the current viewport
      const viewportCenter = scrollTop + containerHeight * 0.3; // Use 30% from top as trigger point

      for (const section of sectionPositions) {
        // If the section's top is above or at the viewport center, it's the active one
        if (section.top <= viewportCenter && section.bottom > viewportCenter) {
          activeSection = section.tab;
          break;
        }
        // If we've passed the viewport center, use the previous section
        if (section.top > viewportCenter) {
          break;
        }
        // Otherwise, this section is the candidate (for when we're between sections)
        activeSection = section.tab;
      }
    }

    // Only update if the active tab has changed
    setActiveTab((prevActiveTab) => {
      if (prevActiveTab !== activeSection) {
        return activeSection;
      }
      return prevActiveTab;
    });
  }, [tabs, sectionRefs, isScrolling]);

  // Add scroll listener with proper cleanup
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      // Add throttling to improve performance
      let ticking = false;
      const throttledHandleScroll = () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            handleScroll();
            ticking = false;
          });
          ticking = true;
        }
      };

      scrollContainer.addEventListener("scroll", throttledHandleScroll, { passive: true });

      // Initial call to set correct active tab on mount - with delay to ensure DOM is ready
      const timer = setTimeout(() => {
        handleScroll();
      }, 100);

      return () => {
        scrollContainer.removeEventListener("scroll", throttledHandleScroll);
        clearTimeout(timer);
      };
    }
  }, [handleScroll]);

  // Additional effect to handle initial load and modal opening
  useEffect(() => {
    if (open && scrollContainerRef.current) {
      // Wait for modal to fully render
      const timer = setTimeout(() => {
        handleScroll();
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [open, handleScroll]);

  // Function to handle tab click and scroll to section
  const handleTabClick = (tab: string) => {
    // Immediately set the active tab
    setActiveTab(tab);

    // Set scrolling flag to prevent scroll detection interference
    setIsScrolling(true);

    // Clear any existing timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    const targetRef = sectionRefs[tab];
    if (targetRef?.current && scrollContainerRef.current) {
      const scrollContainer = scrollContainerRef.current;
      const targetTop = targetRef.current.offsetTop - 20; // 20px offset from top

      scrollContainer.scrollTo({
        top: targetTop,
        behavior: "smooth",
      });

      // Re-enable scroll detection after smooth scroll completes
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 800); // Smooth scroll usually takes about 500-800ms
    } else {
      // If scroll fails, re-enable detection immediately
      setIsScrolling(false);
    }
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const handleSave = () => {
    onSave?.(formData);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  // Format date for display
  const formatDateForDisplay = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const form = useFormContext<FormType>();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[1200px] h-[90%] bg-transparent gap-4 p-0 border-none shadow-none">
        <div className="flex justify-end ">
          <DialogCloseX />
        </div>
        <DialogTitle className="sr-only"> Manual Update Staff Records</DialogTitle>
        <div className="bg-white rounded-lg overflow-y-auto px-5 pb-6" ref={scrollContainerRef}>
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
                onClick={handleSave}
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
                  <div key={tab}>
                    <button
                      onClick={() => handleTabClick(tab)}
                      className={`w-full text-left p-2 transition-colors hover:bg-gray-100 ${
                        activeTab === tab ? "text-blue-700 font-semibold border-l-2 border-blue-600" : "text-gray-600"
                      }`}
                    >
                      {tab}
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
                <div ref={basicInfoRef}>
                  <Card className="w-full max-w-4xl mx-auto bg-[#FBFDFE] border border-gray-200">
                    <CardContent className="p-8">
                      {/* Header Section */}
                      <div className="flex items-start gap-6 mb-8">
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
                            {/* {form.getValues()?.staff[index].fullName || ""} */}
                          </h1>
                          <div className="flex  gap-1 cursor-pointer">
                            <p className="text-gray-600 mb-2">Jooshylola123@gmail.com </p>
                            <Copy size={14} />
                          </div>

                          <div className="flex gap-4 text-sm">
                            <span className="text-gray-500">EM/2019/098</span>
                            <span className="text-blue-600 font-medium">Teacher</span>
                          </div>
                        </div>
                      </div>

                      {/* Personal Details Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <div>
                          <h3 className="text-sm font-medium text-gray-500 mb-2">Gender</h3>
                          <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                            <SelectTrigger className="h-[52px]">
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <h3 className="text-sm font-medium text-gray-500 mb-2">Date of Birth</h3>
                          <Input
                            type="date"
                            value={formData.dateOfBirth}
                            onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                            className="h-[52px]"
                          />
                        </div>

                        <div>
                          <h3 className="text-sm font-medium text-gray-500 mb-2">Marital Status</h3>
                          <Select
                            value={formData.maritalStatus}
                            onValueChange={(value) => handleInputChange("maritalStatus", value)}
                          >
                            <SelectTrigger className="h-[52px]">
                              <SelectValue placeholder="Select marital status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Single">Single</SelectItem>
                              <SelectItem value="Married">Married</SelectItem>
                              <SelectItem value="Divorced">Divorced</SelectItem>
                              <SelectItem value="Widowed">Widowed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <h3 className="text-sm font-medium text-gray-500 mb-2">Contact Details</h3>
                          <Input
                            type="tel"
                            value={formData.contactDetails}
                            onChange={(e) => handleInputChange("contactDetails", e.target.value)}
                            placeholder="Enter phone number"
                            className="h-[52px]"
                          />
                        </div>
                      </div>

                      {/* Home Address */}
                      <div className="mb-8">
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Home Address</h3>
                        <Input placeholder="" value="House 8, Cway Road, Ebute meta" readOnly className="h-[52px]" />
                      </div>

                      {/* Next of Kin Details */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-4">Next of Kin Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Input placeholder="Relationship" value="Sister" readOnly className="h-[52px]" />
                          <Input placeholder="Name" value="Nommadi" readOnly className="h-[52px]" />
                          <Input placeholder="Phone number" value="019292929" readOnly className="h-[52px]" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* WORK DETAILS */}
                <div ref={workDetailsRef}>
                  <Card className="w-full max-w-4xl mx-auto bg-[#FBFDFE] border border-gray-200">
                    <CardContent className="p-8 space-y-5">
                      {/* Employment Start Date */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Employment Start Date</h3>
                        <Input placeholder="" value="Feb 24, 2022" readOnly className="h-[52px]" />
                      </div>

                      {/* Employment Type */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Employment Type</h3>
                        <Select
                          value={formData.employmentType}
                          onValueChange={(value) => handleInputChange("employmentType", value)}
                        >
                          <SelectTrigger className="h-[52px]">
                            <SelectValue placeholder="Select employment type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Full-Time Staff">Full-Time Staff</SelectItem>
                            <SelectItem value="Part-Time Staff">Part-Time Staff</SelectItem>
                            <SelectItem value="Contract Staff">Contract Staff</SelectItem>
                            <SelectItem value="Temporary Staff">Temporary Staff</SelectItem>
                            <SelectItem value="Consultant">Consultant</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Department */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Department</h3>
                        <Select value={formData.department} onValueChange={(value) => handleInputChange("department", value)}>
                          <SelectTrigger className="h-[52px]">
                            <SelectValue placeholder="Select department" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Academic">Academic</SelectItem>
                            <SelectItem value="Administration">Administration</SelectItem>
                            <SelectItem value="Finance">Finance</SelectItem>
                            <SelectItem value="IT">IT</SelectItem>
                            <SelectItem value="Library">Library</SelectItem>
                            <SelectItem value="Security">Security</SelectItem>
                            <SelectItem value="Maintenance">Maintenance</SelectItem>
                            <SelectItem value="Health">Health</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Assigned Classes */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Assigned Classes</h3>
                        <div className="flex flex-wrap gap-2 bg-white py-2 border p-3 rounded-sm min-h-[52px]">
                          <span className="px-4 bg-[#24B7C933] flex items-center rounded-full text-[10px] font-medium border-[2px] border-[#24B7C9]">
                            JSS 1 - GOLD
                          </span>
                        </div>
                      </div>

                      {/* Assigned Subject */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Assigned Subject</h3>
                        <div className="flex flex-wrap gap-2 bg-white py-2 border p-3 rounded-sm min-h-[52px]">
                          <span className="px-4 bg-[#24B7C933] flex items-center rounded-full text-[10px] font-medium border-[2px] border-[#24B7C9]">
                            Mathematics
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* QUALIFICATION AND EXPERIENCE */}
                <div ref={qualificationRef}>
                  <Card className="w-full max-w-4xl mx-auto bg-[#FBFDFE] border border-gray-200">
                    <CardContent className="p-8 space-y-5">
                      {/* Highest Education Level */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Highest Education Level</h3>
                        <Input placeholder="" readOnly value="Higher National Diploma (HND)" className="h-[52px]" />
                      </div>

                      {/* Class of Degree */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Class of Degree</h3>
                        <Input placeholder="" readOnly value="Distinction" className="h-[52px]" />
                      </div>

                      {/* Institution Attended */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Institution Attended</h3>
                        <Input placeholder="" readOnly value="Obafemi Polytechnic of Lagos" className="h-[52px]" />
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
                <div ref={salaryDetailsRef}>
                  <Card className="w-full max-w-4xl mx-auto bg-[#FBFDFE] border border-gray-200">
                    <CardContent className="p-8 space-y-5">
                      {/* Salary */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3">Salary</h3>
                        <Input placeholder="" value="N350,000" readOnly className="h-[52px]" />
                      </div>

                      {/* Bank Details */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-4">Bank Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Input placeholder="Bank Name" value="ABC Bank" readOnly className="h-[52px]" />
                          <Input placeholder="Account Number" value="2345678912" readOnly className="h-[52px]" />
                          <Input placeholder="Account Name" value="Paulina Seer" readOnly className="h-[52px]" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ManualStaffDetailsModal;
