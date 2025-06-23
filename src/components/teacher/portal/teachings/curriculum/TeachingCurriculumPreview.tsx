"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ArrowDown, CloseCircle, Eye } from "iconsax-react";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import PdfViewer from "../PdfViewer";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const TeachingCurriculumPreview = ({ url, title, description }: { url: string; title: string; description: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue">
          <Eye size={14.392} color="#094989" /> Preview
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-auto lg:w-full max-w-[762px]  ">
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
        <div className="flex-1 overflow-hidden">
          <PdfViewer url={url} />
          <div className="flex justify-end gap-4 mt-12">
              <DialogClose className="flex items-center bg-white border-[0.9px] rounded h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue">
                Close
              </DialogClose>
              <Button
                onClick={() => {
                  if (url) {
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = ""; // Let browser infer filename
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }
                }}
                className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]"
              >
                <ArrowDown size={14.392} color="#fff" /> Download
              </Button>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

function Preview({ url }: { url: string }) {
  const [numPages, setNumPages] = useState<number>(1);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [pageWidth, setPageWidth] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  // Calculate optimal scale based on container width
  const calculateOptimalScale = useCallback(() => {
    if (containerWidth && pageWidth) {
      const padding = 32; // Account for padding
      const availableWidth = containerWidth - padding;
      const optimalScale = Math.min(availableWidth / pageWidth, 2.0); // Max scale of 2.0
      return Math.max(optimalScale, 0.3); // Min scale of 0.3
    }
    return 1.0;
  }, [containerWidth, pageWidth]);

  // Update container width on resize
  useEffect(() => {
    const updateContainerWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    updateContainerWidth();
    window.addEventListener("resize", updateContainerWidth);
    return () => window.removeEventListener("resize", updateContainerWidth);
  }, []);

  // Update scale when container or page dimensions change
  useEffect(() => {
    if (containerWidth && pageWidth) {
      const optimalScale = calculateOptimalScale();
      setScale(optimalScale);
    }
  }, [containerWidth, pageWidth, calculateOptimalScale]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setLoading(false);
    setError("");
  }

  function onDocumentLoadError(error: Error) {
    setError(`Failed to load PDF: ${error.message}`);
    setLoading(false);
  }

  function onPageLoadSuccess(page: any) {
    if (!pageWidth) {
      setPageWidth(page.width);
    }
  }

  function goToPrevPage() {
    setPageNumber((page) => Math.max(1, page - 1));
  }

  function goToNextPage() {
    setPageNumber((page) => Math.min(numPages, page + 1));
  }

  function zoomIn() {
    setScale((scale) => Math.min(3.0, scale + 0.2));
  }

  function zoomOut() {
    setScale((scale) => Math.max(0.5, scale - 0.2));
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 flex-wrap">
            <Button onClick={goToPrevPage} disabled={pageNumber <= 1} variant="outline" size="sm">
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <span className="text-sm text-muted-foreground">
              Page {pageNumber} of {numPages}
            </span>

            <Button onClick={goToNextPage} disabled={pageNumber >= numPages} variant="outline" size="sm">
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>

            <div className="flex items-center gap-1 ml-4">
              <Button onClick={zoomOut} variant="outline" size="sm">
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-sm text-muted-foreground px-2">{Math.round(scale * 100)}%</span>
              <Button onClick={zoomIn} variant="outline" size="sm">
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 overflow-auto p-4">
          {loading && (
            <div className="flex items-center justify-center ">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Loading PDF...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center justify-center ">
              <div className="text-center text-red-500">
                <p className="text-sm">{error}</p>
              </div>
            </div>
          )}

          <div className="flex flex-col justify-center w-full">
            <div ref={pageRef} className="shadow-lg">
              <Document
                file={url}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading="Loading..."
                error=""
                className="flex justify-center"
              >
                <Page
                  pageNumber={pageNumber}
                  scale={scale}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  onLoadSuccess={onPageLoadSuccess}
                  className="max-w-full"
                />
              </Document>
            </div>
            <div className="flex justify-end gap-4 mt-12">
              <DialogClose className="flex items-center bg-white border-[0.9px] rounded h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue">
                Close
              </DialogClose>
              <Button
                onClick={() => {
                  if (url) {
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = ""; // Let browser infer filename
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }
                }}
                className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]"
              >
                <ArrowDown size={14.392} color="#fff" /> Download
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
export default TeachingCurriculumPreview;
