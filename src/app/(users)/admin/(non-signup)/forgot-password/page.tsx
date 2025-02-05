import ForgotPasswordForm from "@/components/admin/account-access/ForgotPasswordForm";
import Header from "@/components/admin/signup/Header";
import BackButton from "@/components/BackButton";
import Link from "next/link";

const Page = () => {
  return (
    <div className="relative">
      <div className="md:absolute left-0 top-0 max-w-[427px] mx-auto mb-6">
        <BackButton />
      </div>
      <div className="max-w-[427px] lg:max-w-[546px] w-full mx-auto bg-white p-6 lg:p-8 rounded-[10px]">
        <Header />
        <div className="mt-8 lg:mt-[72px] mb-8">
          <h1 className="font-bold text-2xl text-center text-black mb-3 ">Forgot password</h1>
          <p className="text-center font-medium text-base text-grey-400">
            No worries! We’ll send a reset code to your email address.
          </p>
        </div>
        <div>
          <ForgotPasswordForm />
        </div>
        <hr className="my-3 lg:my-6" />
        <div className="flex justify-between flex-col items-center gap-3 lg:flex-row">
          <p className="text-center font-medium text-sm lg:text-base text-black">Remember your password?</p>
          <Link
            href="/admin/login"
            className="text-sm rounded-[5px] font-medium py-[10px] px-4 text-[#094989] bg-white border-[0.5px] border-[#094989]"
          >
            Go back to Sign in page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Page;
