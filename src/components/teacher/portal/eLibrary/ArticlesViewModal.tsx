"use client";

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Play, X } from "lucide-react";
import Image from "next/image";
import React from "react";

interface VideoModalProps {
  title?: string;
  grade?: string;
  onWatchVideo?: () => void;
  trigger?: React.ReactNode;
  handleOpen: any;
  open: boolean;
  article: any
}

export default function ArticlesViewModal({
  title = "Quadrilaterals",
  grade = "Grade 3D",
  onWatchVideo,
  trigger,
  open,
  handleOpen,
  article
}: VideoModalProps) {
  
  // Get PDF URL from article
  const pdfUrl = article?.url;
  
  // Create a blob URL for better compatibility (optional enhancement)
  const handleDownloadPdf = () => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `${title || 'document'}.pdf`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="flex flex-col items-center max-h-[90%] max-w-[80%] py-7 gap-0 !rounded-[18px]">
        <DialogTitle className="sr-only"></DialogTitle>
        
        {/* Custom close button positioned absolutely */}
        <div className="absolute top-1 -right-14 z-50">
          <DialogTrigger asChild>
            <button className="bg-white text-black rounded-full p-2 shadow-lg transition-colors" onClick={handleOpen}>
              <X size={20} />
            </button>
          </DialogTrigger>
        </div>
{/* 
        <div className="flex items-center justify-between w-full mb-4">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          <div className="flex gap-2">
            <button
              onClick={handleDownloadPdf}
              className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              <Download size={16} />
              Download
            </button>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
            >
              <ExternalLink size={16} />
              Open in New Tab
            </a>
          </div>
        </div> */}

        <div className="w-full h-full border rounded-lg overflow-hidden bg-gray-100">
          {/* Method 1: Direct iframe (may not work due to CORS) */}
          <iframe
            src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`}
            className="w-full h-[600px] border-0"
            title="PDF Preview"
            onError={(e) => {
              console.log('PDF iframe failed to load');
              // You could set a state here to show fallback content
            }}
          />
          
          {/* Method 2: Fallback for when iframe fails */}
          {/* Uncomment this section if iframe doesn't work */}
          {/*
          <div className="flex flex-col items-center justify-center h-[600px] text-gray-600">
            <FileText size={64} className="mb-4" />
            <p className="text-lg font-medium mb-2">PDF Preview Not Available</p>
            <p className="text-sm mb-4 text-center max-w-md">
              The PDF cannot be previewed directly. Please download or open in a new tab to view the document.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDownloadPdf}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download size={18} />
                Download PDF
              </button>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <ExternalLink size={18} />
                Open in New Tab
              </a>
            </div>
          </div>
          */}
        </div>
      </DialogContent>
    </Dialog>
  );
}