"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CloseCircle, Eye } from "iconsax-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

const TeachingCurriculumPreview = ({ url, title, description }: { url: string; title: string; description: string }) => {
  const [open, setOpen] = useState(false);
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [pageWidth, setPageWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updatePageWidth = () => {
      if (containerRef.current) {
        setPageWidth(containerRef.current.offsetWidth - 32); // 32px for padding
      }
    };

    updatePageWidth();
    window.addEventListener("resize", updatePageWidth);
    return () => window.removeEventListener("resize", updatePageWidth);
  }, []);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
  }
  function handlePrevPage() {
    if (pageNumber > 1) {
      setPageNumber(pageNumber - 1);
    }
  }

  function handleNextPage() {
    if (pageNumber < (numPages || 1)) {
      setPageNumber(pageNumber + 1);
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue">
          <Eye size={14.392} color="#094989" /> Preview
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <DialogTitle className="text-2xl font-medium text-[#1A1A1A]">{title || "Preview"}</DialogTitle>
              <p className="text-base font-normal text-[#1A1A1A] line-clamp-2">{description || ""}</p>
            </div>

            <Button variant="ghost" onClick={() => setOpen(false)}>
              <CloseCircle size={24} color="#292D32" />
            </Button>
          </div>
        </DialogHeader>
        <div ref={containerRef}>
          <div className="overflow-hidden rounded-lg bg-white shadow-sm">
            <Document file={url} onLoadSuccess={onDocumentLoadSuccess}>
              <Page
                // pageNumber={pageNumber}
                // // scale={isPreview ? 0.5 : 1}
                // className="!min-w-full"
                // width={pageWidth}
                // canvasRef={ref}
                pageNumber={pageNumber}
                width={pageWidth}
                className="!min-w-full"
                renderTextLayer={false}
                renderAnnotationLayer={false}
                loading={<p className="py-4 text-center">Loading page...</p>}
              />
            </Document>
          </div>
          {numPages && (
            <div className="mb-2 mt-4 flex items-center justify-between">
              <Button variant="outline" onClick={handlePrevPage} disabled={pageNumber === 1}>
                <ChevronLeft className="size-5" />
                Prev
              </Button>
              <p className="hidden text-sm text-base_black sm:block">
                Page {pageNumber} of {numPages}
              </p>
              <Button variant="outline" onClick={handleNextPage} disabled={pageNumber === numPages}>
                Next
                <ChevronRight className="size-5" />
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TeachingCurriculumPreview;
