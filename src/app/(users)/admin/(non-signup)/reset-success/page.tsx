import Header from "@/components/admin/signup/Header";
import BackButton from "@/components/BackButton";
import Image from "next/image";
import Link from "next/link";

const Page = () => {
  return (
    <div className="relative">
      <div className="lg:absolute left-0 top-0 max-w-[327px] mx-auto mb-6">
        <BackButton />
      </div>
      <div className="max-w-[327px] lg:max-w-[546px]  w-full mx-auto bg-white p-6 lg:py-[35px] lg:px-8 rounded-[10px]">
        <Header />

        <div className="">
          <div className="mt-4 lg:mt-12 text-center">
            <div className="mb-6">
              <div className="justify-center items-center flex mb-3">
                <Image src="/icons/checkmark.svg" alt="check" height={48} width={48} className="size-12" />
              </div>
              <h1 className="mb-2 text-xl text-[#302F37] font-semibold">Password reset successfully</h1>

              <p className="text-[#566676] font-medium">Use the new password when signing in this time</p>
            </div>

            <Link
              href="/admin/login"
              className="block rounded-[5px] bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium"
            >
              Take me to sign in page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
