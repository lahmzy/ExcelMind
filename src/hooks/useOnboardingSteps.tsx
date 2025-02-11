import useSchoolSetupStore from "@/store/school-setup-store";
import { useRouter } from "next/navigation";

const useOnboardingSteps = () => {
  const { updateStep } = useSchoolSetupStore();
  const router = useRouter();

  const steps = [
    {
      id: 1,
      title: "School Setup",
      progressValue: 0,
      checklist: [
        {
          id: 1,
          text: "Complete Onboarding",
          icon: "/icons/check-circle.svg",
          complete: true,
          onClick: () => {
            router.push("/admin/dashboard");
            updateStep(1);
          },
        },
        {
          id: 2,
          text: "Complete School Profile",
          icon: "/icons/check-circle.svg",
          complete: true,
          onClick: () => {
            router.push("/admin/dashboard/school-setup");
            updateStep(2);
          },
        },
        {
          id: 3,
          text: "Setup Class Structure",
          icon: "/icons/check-circle.svg",
          complete: true,
          onClick: () => {
            router.push("/admin/dashboard/school-setup");
            updateStep(3);
          },
        },
        {
          id: 4,
          text: "Assessment Setup",
          icon: "/icons/check-circle.svg",
          complete: true,
          onClick: () => {
            router.push("/admin/dashboard/school-setup");
            updateStep(4);
          },
        },
        {
          id: 5,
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
  return { steps };
};

export default useOnboardingSteps;
