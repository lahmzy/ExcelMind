import LoginForm from "@/components/admin/account-access/LoginForm";
import Header from "@/components/admin/signup/Header";
import Link from "next/link";

const Login = () => {
  return (
    <div className="max-w-[427px] lg:max-w-[546px] w-full mx-auto bg-white p-6 lg:p-8 rounded-[10px]">
      <Header />
      <div className="mt-8 lg:mt-[72px] mb-8 lg:mb-12">
        <h1 className="font-bold text-2xl lg:text-4xl text-center text-black mb-4 ">Welcome Back</h1>
      </div>
      <div className="">
        <LoginForm />
      </div>
      <hr className="bg-red-200 my-3 lg:my-6" />
      <div className="flex flex-col justify-center items-center">
        <p className="text-center mb-3 font-medium text-sm lg:text-base text-black">Don&apos;t have an account?</p>

        {process.env.NODE_ENV === "development" ? (
          <Link
            href={"/admin/sign-up"}
            className="text-sm rounded-[5px] font-medium py-[10px] px-4 text-[#094989] bg-[#EDECFE] border-[0.5px] border-[#094989]"
          >
            Create an account instead
          </Link>
        ) : (
          <a
            href={`${process.env.NEXT_PUBLIC_CLIENT_BASE_URL}/admin/sign-up`}
            className="text-sm rounded-[5px] font-medium py-[10px] px-4 text-[#094989] bg-[#EDECFE] border-[0.5px] border-[#094989]"
          >
            Create an account instead
          </a>
        )}
      </div>
    </div>
  );
};

export default Login;
