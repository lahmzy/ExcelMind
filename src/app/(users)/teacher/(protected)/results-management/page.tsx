"use client";

import ResultsTabTable from "@/components/teacher/portal/result-management/ResultsTabTable";
import ResultsTabTop from "@/components/teacher/portal/result-management/ResultsTabTop";
import useTeacherClassWithArms from "@/hooks/graphql/queries/teacher/useTeacherClassWithArms";
import useTeacherGetClassLevelResult from "@/hooks/graphql/queries/teacher/useTeacherGetClassLevelResult";
import { useTeacherTerms } from "@/hooks/graphql/queries/teacher/useTeacherTerms";
import useTermSession from "@/store/attendance-store";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";

const Page = () => {
  const { classesWithArms, isLoading: classesLoading } = useTeacherClassWithArms();
  const { setTerm, term } = useTermSession();
  const { terms: schoolTerm, isLoading: termsLoading } = useTeacherTerms();

  // Debug logs to check data loading
  console.log("classesWithArms:", classesWithArms);
  console.log("term:", term);
  console.log("schoolTerm:", schoolTerm);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [positionOrder, setPositionOrder] = useState<"ASC" | "DESC" | null>(null);

  // Pagination states
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Debounced search for API calls
  const [debouncedSearch, setDebouncedSearch] = useState<string | null>(null);

  // Debounce search term to avoid excessive API calls
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearch(searchTerm ? searchTerm : null);
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [searchTerm]);

  // Set current term when school terms are loaded
  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      if (currentTerm) {
        setTerm({ termId: currentTerm?.id, termLabel: currentTerm.name });
      }
    }
  }, [schoolTerm, setTerm]);

  // Verify we have valid IDs before making the query
  const classLevelId = classesWithArms && classesWithArms.length > 0 ? classesWithArms[0]?.armId : "";
  const termId = term?.termId || "";
  const canMakeQuery = Boolean(classLevelId && termId);

  console.log("Query readiness check:", { classLevelId, termId, canMakeQuery });

  // GraphQL query with all filters - only run when we have valid IDs
  const { data: studentPositionList, loading: queryLoading, error } = useTeacherGetClassLevelResult({
    classLevelId, 
    termId,
    paginationArgs: { page, pageSize },
    search: debouncedSearch,
    positionOrder,
  });

  // Handle position sorting change
  const handlePositionOrderChange = (value: string) => {
    if (value === "asc") {
      setPositionOrder("ASC");
    } else if (value === "desc") {
      setPositionOrder("DESC");
    } else {
      setPositionOrder(null);
    }
  };

  // Handle pagination change
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  // Calculate pagination numbers
  const totalPages = studentPositionList?.metadata?.totalPages || 1;
  const hasNextPage = studentPositionList?.metadata?.hasNextPage || false;
  const hasPreviousPage = studentPositionList?.metadata?.hasPreviousPage || false;


  // Generate page numbers for pagination
  const generatePageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;

    // Always show first page
    pageNumbers.push(1);

    // Calculate range of visible pages
    let startPage = Math.max(2, page - Math.floor(maxVisiblePages / 2));
    const endPage = Math.min(totalPages - 1, startPage + maxVisiblePages - 2);

    // Adjust if we're close to the end
    if (endPage - startPage < maxVisiblePages - 2) {
      startPage = Math.max(2, totalPages - maxVisiblePages + 1);
    }

    // Add ellipsis after first page if needed
    if (startPage > 2) {
      pageNumbers.push("...");
    }

    // Add visible page numbers
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    // Add ellipsis before last page if needed
    if (endPage < totalPages - 1) {
      pageNumbers.push("...");
    }

    // Always show last page if it's different from first page
    if (totalPages > 1) {
      pageNumbers.push(totalPages);
    }

    return pageNumbers;
  };

  // Check if the component is in a loading state
  const isLoading = classesLoading || termsLoading || queryLoading || !canMakeQuery;

  return (
    <section className="flex flex-col gap-[45px]">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-em-black">Result Management - {classesWithArms[0]?.armTitle || ""}</h1>
      </header>

      <main className="pb-12 bg-background rounded-lg px-4">
        <div>
          <ResultsTabTop 
            searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm} 
            data={studentPositionList?.items || []} 
            onSortChange={handlePositionOrderChange}
          />
          <ResultsTabTable isLoading={isLoading} data={studentPositionList?.items || []} />

          {/* Custom Pagination Component */}
          {totalPages > 1 && (
            <div className="mt-4 flex justify-end items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => hasPreviousPage && handlePageChange(page - 1)}
                disabled={!hasPreviousPage}
                className="flex items-center gap-1 h-8 px-2"
              >
                <ArrowLeft2 size={16} />
                <span>Previous</span>
              </Button>

              <div className="flex items-center gap-1">
                {generatePageNumbers().map((pageNum, index) => (
                  <div key={index}>
                    {pageNum === "..." ? (
                      <span className="px-2">...</span>
                    ) : (
                      <Button
                        variant={pageNum === page ? "default" : "outline"}
                        size="sm" 
                        onClick={() => typeof pageNum === 'number' && handlePageChange(pageNum)}
                        className={`h-8 w-8 p-0 ${pageNum === page ? 'bg-primary-blue-300 text-white' : 'text-grey-500'}`}
                      >
                        {pageNum}
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => hasNextPage && handlePageChange(page + 1)}
                disabled={!hasNextPage}
                className="flex items-center gap-1 h-8 px-2"
              >
                <span>Next</span>
                <ArrowRight2 size={16} />
              </Button>
            </div>
          )}
        </div>
      </main>
    </section>
  );
};

export default Page;
