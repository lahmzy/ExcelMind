"use client";

import CurriculumDetail from "@/components/admin/academic/school-curriculum/admin-curriculum/CurriculumDetail";
import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon";
import { Button } from "@/components/ui/button";
import useAdminGetCurriculumDetail from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculumDetail";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const params = useParams<{ curriculumId: string }>();

  const { data: curriculumDetail, loading } = useAdminGetCurriculumDetail({ id: params?.curriculumId });

  return (
    <section className="px-[54px]">
      <header className="flex justify-between items-center">
        <div className="flex-center gap-5">
          <button
            onClick={() => router.back()}
            type="button"
            className="bg-white rounded-[50%] h-10 lg:h-12 w-10 lg:w-12 flex-center border border-gray-200"
          >
            <ArrowLeftIcon className="w-4 lg:w-6" />
          </button>

          <span className="hidden lg:block font-semibold">{curriculumDetail?.title || ""}</span>
        </div>
        <div className="flex items-center gap-3">
          {/* <Button className="h-[39px] px-4 py-[10px] text-primary-blue-300 bg-background rounded-[5px]">Cancel</Button> */}
          <Link href={`/admin/academic/school-curriculum/edit/${params?.curriculumId}`}>
            {" "}
            <Button className="h-[39px] px-4 py-[10px] bg-primary-blue-300 text-background rounded-[5px]">Edit</Button>
          </Link>
        </div>
      </header>
      <main className="mt-8 w-full">
        <CurriculumDetail curriculumDetail={curriculumDetail} />
      </main>
    </section>
  );
};

export default Page;
