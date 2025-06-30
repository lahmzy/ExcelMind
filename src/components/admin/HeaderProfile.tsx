"use client";

import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import useUserInfo from "@/hooks/useUserInfo";
import { logoutUser } from "@/lib/utils";
import useSchoolSetupStore from "@/store/school-setup-store";
import { Image as ImageIcon, LogoutCurve, Setting2 } from "iconsax-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import SchoolLogo from "./SchoolLogo";

const HeaderProfile = () => {
  const router = useRouter();
  const { setIsStudentComplete, setIsTeacherComplete } = useSchoolSetupStore();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full size-[40px]">
        <SchoolLogo MAX_WIDTH={40} MAX_HEIGHT={40} />
        {/* <Image
          src={user?.avatarUrl || localUser?.avatarUrl || "/icons/dummy_logo.svg"}
          alt="Profile"
          className="w-full h-full object-cover rounded-full"
          width={50}
          height={50}
        /> */}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[208px] rounded-[10px] p-2">
        <DropdownMenuItem
          className="flex gap-2 py-3 px-4 items-center text-black text-sm font-semibold cursor-pointer"
          onClick={() => router.push("/admin/academic/settings/manage-profile")}
        >
          <ImageIcon size="32" color="#302F37" variant="Linear" />
          <span>Change photo</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="flex gap-2 py-3 px-4 items-center text-black text-sm font-semibold cursor-pointer"
          onClick={() => router.push("/admin/academic/settings")}
        >
          <Setting2 size="32" color="#302F37" className="font-bold" variant="Linear" />
          <span>School Settings</span>
        </DropdownMenuItem>
        <Logout />
      </DropdownMenuContent>
      <AlertDialogOverlay className="bg-[#000]/90">
        <AlertDialogContent>
          <AlertDialogHeader className="space-y-0">
            <div className="">
              <AlertDialogTitle className="font-bold text-xl text-black">Logout confirmation</AlertDialogTitle>
              <hr className="mt-4 mb-6" />
              <AlertDialogDescription className="text-black ">This will log you out of this dashboard</AlertDialogDescription>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-custom-blue h-auto py-[15.5px] px-4 rounded-[5px]">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setIsStudentComplete(false);
                setIsTeacherComplete(false);
                logoutUser();
                router.push("/admin/sign-in");
              }}
              className="bg-primary-blue-300 text-white h-auto py-[15.5px] px-4 rounded-[5px]"
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialogOverlay>
    </DropdownMenu>
  );
};

function Logout() {
  return (
    <>
      <DropdownMenuItem asChild>
        <AlertDialogTrigger className="flex cursor-pointer w-full gap-2 py-3 px-4 items-center text-black text-sm font-semibold ">
          <LogoutCurve size="32" color="#302F37" variant="Linear" />
          Log out
        </AlertDialogTrigger>
      </DropdownMenuItem>
    </>
  );
}
export default HeaderProfile;
