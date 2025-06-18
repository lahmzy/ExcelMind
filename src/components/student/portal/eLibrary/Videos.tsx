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
import React, { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ArticlesTabContent } from "./ArticlesTabContent";
import { LinksTabContent } from "./LinksTabContent";
import { VideosTabContent } from "./VideosTabContent";
import useStudentGetLibraryMaterials from "@/hooks/graphql/queries/student/e-library/useStudentGetLibraryMaterials";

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
const convertApiDataToVideoFormat = (apiData: any) => {
  return apiData.map((item: any) => ({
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
  const [activeTab, setActiveTab] = useState("links");

  const containerRef = useRef<HTMLDivElement>(null);

  const { loading, error, data, refetch } = useStudentGetLibraryMaterials({
    page: 1,
    pageSize: 20,
    subjectId: Array.isArray(param?.subject) ? param.subject[0] : param?.subject,
    topicId: activeTopicId ? activeTopicId : "",
    // classLevelId:  "f86d9586-11f0-42de-bc13-8b55e27780e2"
  });

  console.log(data, "too")

  useEffect(() => {
    if (activeTopicId) {
      refetch();
    }
  }, [activeTopicId]);

  // Get current data based on active tab
  const getCurrentData = useCallback(() => {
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
  }, [data, activeTab]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const tabs = [
    { value: "links", label: "Links" },
    { value: "videos", label: "Media" },
    { value: "articles", label: "Articles" },
  ];

  const tabContentProps = {
    // No selection or delete props needed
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
    </div>
  );
};

export default VideoManagerTabs;

