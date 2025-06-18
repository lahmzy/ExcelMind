"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DocumentUpload } from "iconsax-react";
import { Upload, X } from "lucide-react";
import { useRef, useState } from "react";

const VeiwStaffCardPage = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tabs = [
    { label: "Basic Information", id: "basic-information" },
    { label: "Work Details", id: "work-details" },
    { label: "Qualification & Experience", id: "qualification-experience" },
    { label: "Salary Details", id: "salary-details" },
  ];
  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    const section = document.getElementById(tabId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setSelectedImage(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSave = () => {
    // onSave?.(formData);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white min-h-screen px-10 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white mb-10">
        <h1 className="text-xl font-semibold text-gray-900">Staff Card</h1>
        <div className="flex gap-3">
          <Button variant="outline" className="px-4 py-2 text-gray-600 hover:text-gray-800">
            Cancel
          </Button>
          <button onClick={handleSave} className="px-6 py-2 bg-[#094989] text-white rounded-md hover:bg-blue-700">
            Save Staff Details
          </button>
        </div>
      </div>

      {/* Sidebar + Page Content */}
      <div className="flex gap-5 flex-1">
        {/* Sidebar */}
        <aside className="max-w-[350px] w-full bg-gray-50 flex-shrink-0 sticky top-0 self-start">
          <div className="p-4">
            {tabs.map((tab) => (
              <>
              <div key={tab.id} className="mb-2">
                <button
                  onClick={() => handleTabClick(tab.id)}
                  className={`w-full text-left p-2  transition-colors ${
                    activeTab === tab.id
                      ? "text-[#094989] font-semibold border-l-2 border-[#094989] "
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {tab.label}
                </button>
              </div>
               <hr className="my-2" />
               </>
            ))}
           
          </div>
        </aside>

        {/* Main Content (flows naturally, uses browser scrollbar) */}
        <main className="flex-1 px-5 pb-6 space-y-6">
          {/* BASIC INFORMATION */}
          <section id="basic-information">
            <Card className="w-full max-w-5xl mx-auto bg-[#FBFDFE] border border-gray-200">
              <CardContent className="p-8">
                <div className="flex items-start gap-6 mb-8">
                  <div className="flex flex-col items-center gap-3">
                    {selectedImage ? (
                      <div className="relative">
                        <img
                          src={selectedImage}
                          alt="Staff profile"
                          className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
                        />
                        <button
                          onClick={handleRemoveImage}
                          className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white border-2 border-white shadow-sm"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border-2 border-gray-200">
                        <div className="w-16 h-16 rounded-full"></div>
                      </div>
                    )}

                    <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                    <Button variant="outline" size="sm" className="text-xs text-[#094989]" onClick={handleUploadClick}>
                      <Upload className="w-3 h-3 mr-1" />
                      {selectedImage ? "Replace" : "Upload Staff Image"}
                    </Button>
                  </div>

                  <div className="flex-1">
                    <h1 className="text-2xl font-semibold text-gray-900 mb-1">Frank Jones</h1>
                    <p className="text-gray-600 mb-2">Jooshylola123@gmail.com</p>
                    <div className="flex gap-4 text-sm">
                      <span className="text-gray-500">EM/2019/098</span>
                      <span className="text-blue-600 font-medium">Teacher</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Gender</h3>
                    <p className="text-gray-900 font-medium">Male</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Date of Birth</h3>
                    <p className="text-gray-900 font-medium">23/34/32</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Marital Status</h3>
                    <p className="text-gray-900 font-medium">Married</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Contact Details</h3>
                    <p className="text-gray-900 font-medium">08123222939</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Home Address</h3>
                  <Input value="House 8, Cway Road, Ebute Meta" className="h-[52px]" />
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-4">Next of Kin Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input value="Sister" className="h-[52px]" />
                    <Input value="Nommadi" className="h-[52px]" />
                    <Input value="019292929" className="h-[52px]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* WORK DETAILS */}
          <section id="work-details">
            <Card className="w-full max-w-5xl mx-auto bg-[#FBFDFE] border border-gray-200">
              <CardContent className="p-8 space-y-5">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Employment Start Date</h3>
                  <Input value="Feb 24, 2022" className="h-[52px]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Employment Type</h3>
                  <Input value="Full-Time Staff" className="h-[52px]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Department</h3>
                  <Input value="Academic" className="h-[52px]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Assigned Classes</h3>
                  <div className="flex flex-wrap items-center  gap-2 bg-white  border p-3 rounded-sm min-h-[52px]">
                    <span className="px-4 bg-[#24B7C933] py-1 rounded-full text-[10px] font-medium border-2 border-[#24B7C9]">
                      JSS 1 - GOLD
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Assigned Subject</h3>
                  <div className="flex items-center flex-wrap gap-2 bg-white py-2 border p-3 rounded-sm min-h-[52px]">
                    <span className="px-4 bg-[#24B7C933] py-1 rounded-full text-[10px] font-medium border-2 border-[#24B7C9]">
                      Mathematics
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* QUALIFICATION & EXPERIENCE */}
          <section id="qualification-experience">
            <Card className="w-full max-w-5xl mx-auto bg-[#FBFDFE] border border-gray-200">
              <CardContent className="p-8 space-y-5">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Highest Education Level</h3>
                  <Input value="Higher National Diploma (HND)" className="h-[52px]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Class of Degree</h3>
                  <Input value="Distinction" className="h-[52px]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Institution Attended</h3>
                  <Input value="Obafemi Polytechnic of Lagos" className="h-[52px]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Staff Resume</h3>
                  <button className="flex items-center gap-2 px-4 py-2 text-blue-600 border border-gray-300 rounded-lg">
                    <DocumentUpload color="#094989" className="w-4 h-4" />
                    <span className="text-sm font-medium">Upload Resume</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* SALARY DETAILS */}
          <section id="salary-details">
            <Card className="w-full max-w-5xl mx-auto bg-[#FBFDFE] border border-gray-200">
              <CardContent className="p-8 space-y-5">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Salary</h3>
                  <Input value="N350,000" className="h-[52px]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-4">Bank Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input value="ABC Bank" className="h-[52px]" />
                    <Input value="2345678912" className="h-[52px]" />
                    <Input value="Paulina Seer" className="h-[52px]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
};

export default VeiwStaffCardPage;
