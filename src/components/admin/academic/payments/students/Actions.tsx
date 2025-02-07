import { Button } from "@/components/ui/button";
import useDocumentDownload from "@/hooks/useDocumentDownload";
import { ImportCurve, Refresh } from "iconsax-react";
import OptionalFees from "./OptionalFees";

const Actions = ({ column, data }: { column: any[]; data: any[] }) => {
  const { downloadAsCSV } = useDocumentDownload();

  function handleDownload() {
    downloadAsCSV(data, column, "payment");
  }
  return (
    <div className="flex gap-3 flex-wrap">
      <Button className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center">
        <Refresh color="#094989" size="16" />
        Refresh
      </Button>
      <OptionalFees />
      <Button
        onClick={handleDownload}
        className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center"
      >
        <ImportCurve size="16" color="#094989" />
        Download report
      </Button>
    </div>
  );
};

export default Actions;
