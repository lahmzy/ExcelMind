// components/modals/UploadMaterialModal.tsx
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DocumentUpload } from "iconsax-react";
import { Clock, X } from "lucide-react";
import React from "react";

interface UploadMaterialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubjectTeacherClick: () => void;
}

export const UploadMaterialModal: React.FC<UploadMaterialModalProps> = ({ isOpen, onClose, onSubjectTeacherClick }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="flex flex-row items-center justify-between border-b pb-2">
          <DialogTitle className="text-xl font-semibold text-center">Upload Material</DialogTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-6 w-6 rounded-full border-2">
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="flex flex-col items-center space-y-4 py-4">
          <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
            {/* <Clock className="w-8 h-8 text-cyan-500" /> */}
            <DocumentUpload color="#24B7C9" size={20}/>
          </div>

          <div className="text-center">
            <h2 className="text-lg font-[700] mb-2">Upload Material</h2>
            <p className="text-gray-600 text-xs">
              Are you uploading as a Class Teacher or a Subject Teacher? Please select your role to proceed.
            </p>
          </div>

          <div className="flex gap-4 w-full">
            <Button
              variant="outline"
              className="flex-1 py-3 text-primary-blue-300 border-primary-blue-300 hover:bg-blue-50"
              onClick={onSubjectTeacherClick}
            >
              Subject Teacher
            </Button>
            <Button className="flex-1 py-3 bg-primary-blue-300  text-white" onClick={onSubjectTeacherClick}>
              Class Teacher
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
