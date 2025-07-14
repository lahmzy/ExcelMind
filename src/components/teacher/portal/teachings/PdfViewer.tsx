import { Card, CardContent } from "@/components/ui/card";
import { useCallback, useEffect, useRef, useState } from "react";

function PdfViewer({ url }: { url: string }) {
  const pageRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <Card className="min-h-[400px]">
        {/* <CardHeader>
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
        </CardHeader> */}

        <CardContent className="flex-1 overflow-auto p-4">
          {/* {loading && (
            <div className="flex items-center justify-center ">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Loading PDF...</p>
              </div>
            </div>
          )} */}

          {/* {error && (
            <div className="flex items-center justify-center ">
              <div className="text-center text-red-500">
                <p className="text-sm">{error}</p>
              </div>
            </div>
          )} */}

          <div className="flex flex-col justify-center w-full">
            <div ref={pageRef} className="shadow-lg">
              {/* <Document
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
              </Document> */}

              {/* <DocViewer
                documents={[{ uri: url }]}
                config={{
                  header: {
                    disableFileName: true,
                  },
                }}
              /> */}
              <embed
                src={`https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`}
                width="100%"
                height="400px"
                className="w-full min-h-[520px] border-none"
                style={{ border: "none" }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
export default PdfViewer;
