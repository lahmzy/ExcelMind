import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { useRef, useState } from "react";
import DataTable, { TableColumn } from "react-data-table-component";

const columns = [
  {
    name: "Full Name",
    selector: (row: any) => row.fullName,
  },
  {
    name: "Email",
    selector: (row: any) => row.email,
  },
  {
    name: "Gender",
    selector: (row: any) => row.gender,
  },
  {
    name: "Date of Birth",
    selector: (row: any) => row.dateOfBirth,
      minWidth: "170px",
    width: "170px",
  },
  {
    name: "Marital Status",
    selector: (row: any) => row.maritalStatus,
      minWidth: "150px",
    width: "150px",
  },
  {
    name: "Employment Type",
    selector: (row: any) => row.employmentType,
    minWidth: "150px",
    width: "150px",
  },
  {
    name: "Date of Employment",
    selector: (row: any) => row.dateOfEmployment,
      minWidth: "170px",
    width: "170px",
    
  },
  {
    name: "Contact Details",
    selector: (row: any) => row.contactDetails,
  },
  {
    name: "Home Address",
    selector: (row: any) => row.homeAddress,
  },
  {
    name: "Department",
    selector: (row: any) => row.department,
  },
  {
    name: "Next of Kin Name",
    selector: (row: any) => row.nextOfKinName,
    minWidth: "150px",
    width: "150px",
  },
  {
    name: "Next of Kin Relationship",
    selector: (row: any) => row.nextOfKinRelationship,
    minWidth: "190px",
    width: "190px",
  },
  {
    name: "Next of Kin Contact Details",
    selector: (row: any) => row.nextOfKinContact,
    minWidth: "210px",
    width: "210px",
  },
  {
    name: "Bank Name",
    selector: (row: any) => row.bankName,
  },
  {
    name: "Account Name",
    selector: (row: any) => row.accountName,
      minWidth: "150px",
    width: "150px",
    
  },
  {
    name: "Account Number",
    selector: (row: any) => row.accountNumber,
    minWidth: "150px",
    width: "150px",
  },
  {
    name: "Highest Educational Level",
    selector: (row: any) => row.educationLevel,
    minWidth: "200px",
    width: "200px",
  },
  {
    name: "Class of Degree",
    selector: (row: any) => row.degreeClass,
    minWidth: "150px",
    width: "150px",
  },
  {
    name: "Institution Attended",
    selector: (row: any) => row.institution,
    minWidth: "170px",
    width: "170px",
  },
];

const StudentPreviewList = () => {
  const { students } = useAdminCreateUserStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentSection, setCurrentSection] = useState(0);

  const TOTAL_HEADERS = 19;
  const SECTIONS = 3;
  const HEADERS_PER_SECTION = Math.ceil(TOTAL_HEADERS / SECTIONS); // 7 headers per section

  // Calculate scroll distance based on container width and sections
  const getScrollDistance = () => {
    if (!scrollContainerRef.current) return 200;

    const containerWidth = scrollContainerRef.current.clientWidth;
    const totalScrollWidth = scrollContainerRef.current.scrollWidth;

    // Calculate scroll distance as 1/3 of the scrollable area
    const scrollDistance = (totalScrollWidth - containerWidth) / (SECTIONS - 1);
    return Math.max(scrollDistance, 200); // Minimum 200px fallback
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current && currentSection > 0) {
      const scrollDistance = getScrollDistance();
      scrollContainerRef.current.scrollBy({
        left: -scrollDistance,
        behavior: "smooth",
      });
      setCurrentSection((prev) => Math.max(0, prev - 1));
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current && currentSection < SECTIONS - 1) {
      const scrollDistance = getScrollDistance();
      scrollContainerRef.current.scrollBy({
        left: scrollDistance,
        behavior: "smooth",
      });
      setCurrentSection((prev) => Math.min(SECTIONS - 1, prev + 1));
    }
  };

 

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        {/* Section indicators */}
        {/* <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">
            Section {currentSection + 1} of {SECTIONS}
          </span>
          <div className="flex gap-1">
            {Array.from({ length: SECTIONS }, (_, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  currentSection === index ? "bg-blue-500" : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to section ${index + 1}`}
              />
            ))}
          </div>
        </div> */}
        <div>

        </div>

        {/* Scroll controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={scrollLeft}
            disabled={currentSection === 0}
            className={`p-2 rounded-full border transition-colors ${
              currentSection === 0 ? "border-gray-200 text-gray-300 cursor-not-allowed" : "border-gray-300 hover:bg-gray-50"
            }`}
            aria-label="Scroll to previous section"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
         <p className="text-sm text-gray-500"> More details</p>
          <button
            onClick={scrollRight}
            disabled={currentSection === SECTIONS - 1}
            className={`p-2 rounded-full border transition-colors ${
              currentSection === SECTIONS - 1
                ? "border-gray-200 text-gray-300 cursor-not-allowed"
                : "border-gray-300 hover:bg-gray-50"
            }`}
            aria-label="Scroll to next section"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9,6 15,12 9,18"></polyline>
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="max-w-[900px] w-full overflow-x-auto overflow-y-hidden"
        style={{ scrollbarWidth: "thin" }}
        onScroll={(e: any) => {
          // Update current section based on scroll position
          const { scrollLeft, scrollWidth, clientWidth } = e.target;
          const maxScrollLeft = scrollWidth - clientWidth;
          const scrollPercentage = maxScrollLeft > 0 ? scrollLeft / maxScrollLeft : 0;
          const newSection = Math.round(scrollPercentage * (SECTIONS - 1));
          setCurrentSection(newSection);
        }}
      >
        <div style={{ minWidth: "max-content" }}>
          <DataTable columns={columns} data={students} keyField="name" fixedHeader customStyles={customStyles} />
        </div>
      </div>

      {/* Section labels for reference */}
      {/* <div className="mt-2 text-xs text-gray-500 flex justify-between">
        <span>Headers 1-{Math.min(7, TOTAL_HEADERS)}</span>
        <span>
          Headers {Math.min(8, TOTAL_HEADERS)}-{Math.min(14, TOTAL_HEADERS)}
        </span>
        <span>
          Headers {Math.min(15, TOTAL_HEADERS)}-{TOTAL_HEADERS}
        </span>
      </div> */}
    </div>
  );
};

export default StudentPreviewList;

const customStyles = {
  table: {
    style: {
      border: "1px solid #DBE5F0",
      borderTop: 0,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
      minWidth: "100%",
    },
  },
  headRow: {
    style: {
      background: "#DBE5F0",
      borderTopLeftRadius: 9,
      borderTopRightRadius: 9,
    },
  },
  head: {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "#566676",
      whiteSpace: "nowrap",
    },
  },
  cells: {
    style: {
      paddingBlock: 16,
      whiteSpace: "nowrap",
    },
  },
};
