"use client";

import UsersIcon from "@/components/icons/UsersIcon";
import useSchoolSetupStore from "@/store/school-setup-store";
import Image from "next/image";
import { useRouter } from "next/navigation";
import StudentUploadModal from "./AddUsers/StudentUploadModal";
import TeacherUploadModal from "./AddUsers/TeacherUploadModal";

export default function OnboardingCards() {
  const { updateStep } = useSchoolSetupStore();
  const router = useRouter();

  const steps = [
    {
      id: 1,
      title: "School Setup",
      progress: "80% Completed",
      progressValue: 80,
      checklist: [
        {
          text: "Complete Onboarding",
          icon: "/icons/check-circle.svg",
          complete: true,
          onClick: () => {
            router.push("/admin/dashboard/school-setup");
            updateStep(3);
          },
        },
        {
          text: "Complete School Profile",
          icon: "/icons/check-circle.svg",
          complete: true,
          onClick: () => {
            router.push("/admin/dashboard/school-setup");
            updateStep(2);
          },
        },
        {
          text: "Setup Class Structure",
          icon: "/icons/check-circle.svg",
          complete: true,
          onClick: () => {
            router.push("/admin/dashboard/school-setup");
            updateStep(3);
          },
        },
        {
          text: "Assessment Setup",
          icon: "/icons/check-circle.svg",
          complete: true,
          onClick: () => {
            router.push("/admin/dashboard/school-setup");
            updateStep(4);
          },
        },
        {
          text: "Setup School fees",
          icon: "/icons/check-circle.svg",
          complete: true,
          onClick: () => {
            router.push("/admin/dashboard/school-setup");
            updateStep(5);
          },
        },
      ],
      icon: "/icons/school-icon.svg",
    },
    {
      id: 2,
      title: "Add Students",
      description: "Onboard your students to access learning tools and track performance",
      buttonText: "Add Students",
      icon: "/icons/add_students.svg",
    },
    {
      id: 3,
      title: "Add Teachers",
      description: "Bring in your teaching team to deliver exceptional learning experiences",
      buttonText: "Add Teachers",
      icon: "/icons/add_teachers.svg",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-7 gap-12">
      {/* Card 1 */}
      <section className="space-y-4 w-full  lg:col-span-3">
        <h1>1.</h1>
        <div className="rounded-lg bg-white p-6 shadow-md space-y-8">
          <div className="grid grid-cols-6">
            <Image src="/icons/dummy_logo.svg" alt="Profile" width={50} height={50} className="" />

            <div className="w-full col-span-5">
              <h3 className="text-base font-medium">{steps[0].title}</h3>

              <div className="flex justify-between gap-5 pt-2 items-center w-full">
                <div className="relative h-2 w-full rounded-full bg-gray-200">
                  <div
                    className="absolute h-full rounded-full bg-green-500"
                    style={{ width: `${steps[0].progressValue}%` }}
                  ></div>
                </div>

                <p className="text-xs text-gray-500 whitespace-nowrap">{steps[0].progress}</p>
              </div>
            </div>
          </div>

          <hr className="h-[1.2px] bg-[#DBE5F0]" />

          <ul className="mt-4 space-y-6 text-gray-700">
            {steps[0].checklist!.map((item, index) => (
              <li key={index} className="flex items-center space-x-2 cursor-pointer" onClick={item.onClick}>
                <Image
                  src={item.icon}
                  alt="Check Icon"
                  width={20}
                  height={20}
                  className={`${item.complete ? "text-green-500" : "text-gray-500"}`}
                />
                <span className={`${item.complete ? "text-gray-700" : "text-gray-400"}`}>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Card 2 */}
      <section className="space-y-4 w-full lg:col-span-2">
        <h1>2.</h1>
        <div className="rounded-lg bg-white p-6 shadow-md flex flex-col items-center gap-2">
          <Image src={steps[1].icon} alt="Students Icon" className="h-16 w-16 mb-4" width={16} height={16} />
          <p className="text-center text-sm text-[#302F37] mb-4">{steps[1].description}</p>
          <StudentUploadModal>
            <button className="rounded-md flex-center h-11 w-44 bg-[#094989] text-sm font-medium text-white hover:bg-blue-700">
              <UsersIcon className="h-5 w-5 mr-2" />
              {steps[1].buttonText}
            </button>
          </StudentUploadModal>
        </div>
      </section>

      {/* Card 3 */}
      <section className="space-y-4 w-full lg:col-span-2">
        <h1>3.</h1>
        <div className="rounded-lg bg-white p-6 shadow-md flex flex-col items-center gap-2">
          <Image src={steps[2].icon} alt="Teachers Icon" className="h-16 w-16 mb-4" width={16} height={16} />

          <p className="text-center text-sm text-[#302F37] mb-4">{steps[2].description}</p>
          <TeacherUploadModal>
            <button className="rounded-md flex-center h-11 w-44 bg-[#094989] text-sm font-medium text-white hover:bg-blue-700">
              <UsersIcon className="h-5 w-5 mr-2" />
              {steps[2].buttonText}
            </button>
          </TeacherUploadModal>
        </div>
      </section>
    </div>
  );
}
