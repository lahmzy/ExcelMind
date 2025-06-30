"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TEACHER_DELETE_LIBRARY_MATERIAL } from "@/hooks/graphql/mutations/eLibrary/delete-material";
import useTeacherGetLibraryMaterials from "@/hooks/graphql/queries/teacher/eLibrary/useTeacherGetLibraryMaterials";
import { useMutation } from "@apollo/client";
import { useParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ArticlesTabContent } from "./ArticlesTabContent";
import { LinksTabContent } from "./LinksTabContent";
import { VideosTabContent } from "./VideosTabContent";

interface TeacherLibraryMaterial {
  id: string;
  title: string;
  description: string | null;
  fileUrl: string;
  fileExtension: string | null;
  fileSize: number;
  downloadCount: number;
  viewCount: number;
  thumbnailUrl: string | null;
  materialType: "VIDEO" | "ARTICLE" | "LINK";
  isActive: boolean;
  message: string;
  organizationId: string;
  subjectId: string;
  topicId: string;
  uploadedAt: string;
  uploadedById: string;
  status: string;
}

// Extended Video interface with additional API fields
interface Video {
  id: string;
  title: string;
  url: string;
  type: "link" | "video" | "article";
  fileSize?: number;
  uploadedAt?: string;
  downloadCount?: number;
  viewCount?: number;
}

// Helper function to convert API data to component format
const convertApiDataToVideoFormat = (apiData: TeacherLibraryMaterial[]) => {
  return apiData.map((item) => ({
    id: item.id,
    title: item.title,
    url: item.fileUrl,
    type: item.materialType.toLowerCase() as "link" | "video" | "article",
    fileSize: item.fileSize,
    uploadedAt: item.uploadedAt,
    downloadCount: item.downloadCount,
    viewCount: item.viewCount,
  }));
};

interface VideoManagerTabsProps {
  activeTopicId?: string | null;
}

const VideoManagerTabs = ({ activeTopicId }: VideoManagerTabsProps) => {
  const param = useParams();
  const [selectedVideos, setSelectedVideos] = useState<Set<string>>(new Set());
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [activeTab, setActiveTab] = useState("links");

  const containerRef = useRef<HTMLDivElement>(null);

  const { loading, error, data, refetch } = useTeacherGetLibraryMaterials({
    page: 1,
    pageSize: 20,
    subjectId: Array.isArray(param?.subject) ? param.subject[0] : param?.subject,
    topicId: activeTopicId ? activeTopicId : "",
  });

  const [deleteMaterial, { loading: deleteMaterialLoading, error: deleteMaterialError }] = useMutation(
    TEACHER_DELETE_LIBRARY_MATERIAL,
    {
      onCompleted: (data) => {
        // toast.success(data.teacher_deleteLibraryMaterial || "Deleted successfully");
        refetch(); // Refetch data after successful deletion
      },
      onError: (error) => {
        toast.error(error.message);
      },
    },
  );

  // Get filtered data based on materialType
  const getFilteredData = (materialType: "VIDEO" | "ARTICLE" | "LINK") => {
    if (!data) return [];

    const filteredApiData = data?.filter((item: any) => item.materialType === materialType);

    const validatedData = filteredApiData.map((item) => ({
      ...item,
      materialType: item.materialType as "VIDEO" | "ARTICLE" | "LINK",
    }));

    return convertApiDataToVideoFormat(validatedData);
  };

  useEffect(() => {
    if (activeTopicId) {
      refetch().then(() => {
        // Reset selections after data refresh
        setSelectedVideos(new Set());
        setIsSelectionMode(false);
      });
    }
  }, [activeTopicId, refetch]);

  // Get current data based on active tab
  const getCurrentData = () => {
    if (!data) return [];

    let materialType: "VIDEO" | "ARTICLE" | "LINK";

    switch (activeTab) {
      case "links":
        materialType = "LINK";
        break;
      case "videos":
        materialType = "VIDEO";
        break;
      case "articles":
        materialType = "ARTICLE";
        break;
      default:
        materialType = "LINK";
    }

    const filteredApiData = data.filter((item: any) => item.materialType === materialType);

    const validatedData = filteredApiData.map((item) => ({
      ...item,
      materialType: item.materialType as "VIDEO" | "ARTICLE" | "LINK",
    }));

    return convertApiDataToVideoFormat(validatedData);
  };

  const handleDelete = async (materialIds: string[]) => {
    console.log("handleDelete called with IDs:", materialIds); // Debug log

    if (materialIds.length === 0) {
      console.error("No IDs provided for deletion");
      return;
    }

    try {
      await deleteMaterial({
        variables: {
          input: { ids: materialIds },
        },
      });
    } catch (error) {
      console.error("Delete error:", error);
      throw error; // Re-throw to handle in confirmDelete
    }
  };

  // Click outside to cancel selection
  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
  //       if (isSelectionMode) {
  //         setSelectedVideos(new Set());
  //         setIsSelectionMode(false);
  //       }
  //     }
  //   };

  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, [isSelectionMode]);

  const handleTrashClick = (videoId: string) => {
    if (!isSelectionMode) {
      // Enter selection mode and select this item
      setIsSelectionMode(true);
      setSelectedVideos(new Set([videoId]));
    } else {
      // If in selection mode, show delete modal
      setShowDeleteModal(true);
    }
  };

  const handleCheckboxChange = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedVideos);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedVideos(newSelected);
  };

  const handleSelectAll = () => {
    const currentData = getCurrentData();
    const allIds = currentData.map((item) => item.id);
    const allSelected = allIds.every((id) => selectedVideos.has(id));

    if (allSelected) {
      // Unselect all
      setSelectedVideos(new Set());
    } else {
      // Select all
      setSelectedVideos(new Set(allIds));
    }
  };

  const handleDeleteSelected = () => {
    if (selectedVideos.size === 0) return;
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    console.log("selectedVideos Set:", selectedVideos); // Debug log
    const idsArray = Array.from(selectedVideos);
    console.log("IDs array to delete:", idsArray); // Debug log

    if (idsArray.length === 0) {
      toast.error("No items selected for deletion");
      return;
    }

    try {
      await handleDelete(idsArray);
      toast.success(`Successfully deleted ${idsArray.length} item${idsArray.length > 1 ? "s" : ""}`);

      // Clear selection and reset states only after successful deletion
      setSelectedVideos(new Set());
      setIsSelectionMode(false);
      setShowDeleteModal(false);
    } catch (error) {
      console.error("Failed to delete items:", error);
      // Don't clear selection if deletion failed
    }
  };

  const cancelSelection = () => {
    setSelectedVideos(new Set());
    setIsSelectionMode(false);
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    // Reset selection mode when changing tabs
    setSelectedVideos(new Set());
    setIsSelectionMode(false);

    // Force a small delay to ensure state is updated before rendering
    setTimeout(() => {
      // This ensures the tab content re-renders with correct data
    }, 0);
  };

  // Enter selection mode when checkbox is clicked
  const handleEnterSelectionMode = (id: string, checked: boolean) => {
    if (!isSelectionMode) {
      setIsSelectionMode(true);
    }
    handleCheckboxChange(id, checked);
  };

  const tabs = [
    { value: "links", label: "Links" },
    { value: "videos", label: "Media" },
    { value: "articles", label: "Articles" },
  ];

  useEffect(() => {
    // Reset selections when data changes to prevent inconsistencies
    setSelectedVideos(new Set());
    setIsSelectionMode(false);
  }, [data.length]);

  const tabContentProps = {
    selectedVideos,
    isSelectionMode,
    onTrashClick: handleTrashClick,
    onCheckboxChange: handleEnterSelectionMode,
    onSelectAll: handleSelectAll,
    onDeleteSelected: handleDeleteSelected,
    onCancel: cancelSelection,
    loading: deleteMaterialLoading,
  };

  if (loading) {
    return (
      <div className="w-full bg-white p-5 rounded-[16px] flex justify-center items-center h-64">
        <div className="text-gray-500">Loading materials...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full bg-white p-5 rounded-[16px] flex justify-center items-center h-64">
        <div className="text-red-500">Error loading materials: {error.message}</div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full bg-white p-5 rounded-[16px] ">
      <Tabs value={activeTab} className="w-full" onValueChange={handleTabChange}>
        <TabsList className="grid max-w-fit rounded-full grid-cols-3 border bg-white space-x-1">
          {tabs?.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="relative text-[#8999A9]
          text-xs
             data-[state=active]:rounded-full 
             data-[state=active]:bg-blue-700 
             data-[state=active]:max-w-[60px] 
             data-[state=active]:text-white 
             bg-gradient-to-r 
             data-[state=active]:from-[#2F327D] 
             data-[state=active]:to-[#427FFF]"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="links" className="mt-6">
          <LinksTabContent data={activeTab === "links" ? getCurrentData() : []} contentType="links" {...tabContentProps} />
        </TabsContent>

        <TabsContent value="videos" className="mt-6">
          <VideosTabContent data={activeTab === "videos" ? getCurrentData() : []} contentType="videos" {...tabContentProps} />
        </TabsContent>

        <TabsContent value="articles" className="mt-6">
          <ArticlesTabContent
            data={activeTab === "articles" ? getCurrentData() : []}
            contentType="articles"
            {...tabContentProps}
          />
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation Modal */}
      <AlertDialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-semibold">
              Are You Sure You Want to Delete {selectedVideos.size > 1 ? "These" : "This"}{" "}
              {activeTab === "links" ? "Link" : activeTab === "videos" ? "Video" : "Article"}
              {selectedVideos.size > 1 ? `s (${selectedVideos.size} items)` : ""}?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center pt-2">
              This action will permanently remove the selected{" "}
              {activeTab === "links" ? "link" : activeTab === "videos" ? "video" : "article"}
              {selectedVideos.size > 1 ? "s" : ""}.
              <br />
              This cannot be undone. Are you sure you want to continue?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex gap-2 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(false)}
              className="flex-1"
              disabled={deleteMaterialLoading}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              className="flex-1 bg-red-600 hover:bg-red-700"
              disabled={deleteMaterialLoading}
            >
              {deleteMaterialLoading ? "Deleting..." : "Delete"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default VideoManagerTabs;
