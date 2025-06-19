"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { RPConfig, RPDefaultLayout, RPPages, RPProvider } from "@pdf-viewer/react";
import { CloseCircle, Eye } from "iconsax-react";
import { useState } from "react";

// import { Document, Page, pdfjs } from "react-pdf";

// pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

const TeachingCurriculumPreview = ({ url, title, description }: { url: string; title: string; description: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue">
          <Eye size={14.392} color="#094989" /> Preview
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh]">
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
        <div>
          <RPConfig>
            <RPProvider src={url || ""}>
              <RPDefaultLayout className="h-full max-h-[70vh]">
                <RPPages />
              </RPDefaultLayout>
            </RPProvider>
          </RPConfig>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TeachingCurriculumPreview;
