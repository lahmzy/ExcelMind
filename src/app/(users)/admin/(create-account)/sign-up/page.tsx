import Header from "@/components/admin/signup/Header";
import StepContent from "@/components/admin/signup/StepContent";
import Steps from "@/components/admin/signup/Steps";
import Link from "next/link";

const SignUp = () => {
  return (
    <div className="py-14 h-full px-6 lg:bg-none lg:h-screen bg-bluish lg:bg-white bg-no-repeat bg-[url('/images/wave.png')] bg-bottom bg-[length:100%_283px] lg:bg-[length:100%_50%]">
      <div className="w-full rounded-[10px] bg-white p-5 max-w-[498px] mx-auto">
        <Header />
        <div className="mt-[72px] mb-12">
          <h1 className="font-bold text-4xl text-center text-black mb-4 ">Join us today</h1>
          <Steps />
        </div>

        <div>
          <StepContent />
        </div>
        <hr className="bg-red-200 my-6" />
        <div className="flex flex-col justify-center items-center">
          <p className="text-center mb-3 font-medium text-base text-black">Have an existing account</p>
          <Link
            href="/admin/login"
            className="text-sm rounded-[5px] font-medium py-[10px] px-4 text-[#094989] bg-[#EDECFE] border-[0.5px] border-[#094989]"
          >
            Sign in instead
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
