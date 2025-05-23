"use client"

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
  import { Checkbox } from "@/components/ui/checkbox";
  import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
  import { Check, ExternalLink, Trash, Trash2, Play, FileText } from "lucide-react";
  import React, { useEffect, useRef, useState } from "react";
import { LinksTabContent } from "./LinksTabContent";
import { VideosTabContent } from "./VideosTabContent";
import { ArticlesTabContent } from "./ArticlesTabContent";
  
  interface Video {
    id: string;
    title: string;
    url: string;
    type: 'link' | 'video' | 'article';
  }
  
  const VideoManagerTabs = () => {
    const [videos, setVideos] = useState<Video[]>([
      { id: "1", title: "youtube.com/quadilaterals-b.....", url: "https://youtube.com/quadilaterals-b", type: 'link' },
      { id: "2", title: "youtube.com/quadilaterals-b.....", url: "https://youtube.com/quadilaterals-b", type: 'link' },
      { id: "3", title: "youtube.com/quadilaterals-b.....", url: "https://youtube.com/quadilaterals-b", type: 'link' },
      { id: "4", title: "youtube.com/quadilaterals-b.....", url: "https://youtube.com/quadilaterals-b", type: 'link' },
      { id: "5", title: "youtube.com/quadilaterals-b.....", url: "https://youtube.com/quadilaterals-b", type: 'link' },
    ]);
  
    const [videoContent, setVideoContent] = useState<Video[]>([
      { id: "v1", title: "Quadilaterals", url: "https://youtube.com/quadilaterals", type: 'video' },
      { id: "v2", title: "Quadilaterals", url: "https://youtube.com/quadilaterals", type: 'video' },
      { id: "v3", title: "Quadilaterals", url: "https://youtube.com/quadilaterals", type: 'video' },
      { id: "v4", title: "Quadilaterals", url: "https://youtube.com/quadilaterals", type: 'video' },
      { id: "v5", title: "Quadilaterals", url: "https://youtube.com/quadilaterals", type: 'video' },
    ]);
  
    const [articles, setArticles] = useState<Video[]>([
      { id: "a1", title: "Quadilaterals", url: "https://example.com/quadilaterals.pdf", type: 'article' },
      { id: "a2", title: "Quadilaterals", url: "https://example.com/quadilaterals.pdf", type: 'article' },
    ]);
  
    const [selectedVideos, setSelectedVideos] = useState<Set<string>>(new Set());
    const [isSelectionMode, setIsSelectionMode] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [videoToDelete, setVideoToDelete] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState("links");
  
    const containerRef = useRef<HTMLDivElement>(null);
  
    // Click outside to cancel selection
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          if (isSelectionMode) {
            setSelectedVideos(new Set());
            setIsSelectionMode(false);
          }
        }
      };
  
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isSelectionMode]);
  
    // Get current data based on active tab
    const getCurrentData = () => {
      switch (activeTab) {
        case 'links': return videos;
        case 'videos': return videoContent;
        case 'articles': return articles;
        default: return videos;
      }
    };
  
    const setCurrentData = (newData: Video[]) => {
      switch (activeTab) {
        case 'links': setVideos(newData); break;
        case 'videos': setVideoContent(newData); break;
        case 'articles': setArticles(newData); break;
      }
    };
  
    const handleTrashClick = (videoId: string) => {
      if (!isSelectionMode) {
        setIsSelectionMode(true);
        setSelectedVideos(new Set([videoId]));
      } else {
        setVideoToDelete(videoId);
        setShowDeleteModal(true);
      }
    };
  
    const handleCheckboxChange = (videoId: string, checked: boolean) => {
      const newSelected = new Set(selectedVideos);
      if (checked) {
        newSelected.add(videoId);
      } else {
        newSelected.delete(videoId);
      }
      setSelectedVideos(newSelected);
  
      // Exit selection mode if no videos are selected
      if (newSelected.size === 0) {
        setIsSelectionMode(false);
      }
    };
  
    const handleSelectAll = () => {
      const currentData = getCurrentData();
      const allVideoIds = new Set(currentData.map((video) => video.id));
  
      // If all videos are already selected, unselect all. Otherwise, select all.
      if (selectedVideos.size === currentData.length) {
        setSelectedVideos(new Set());
        setIsSelectionMode(false);
      } else {
        setSelectedVideos(allVideoIds);
      }
    };
  
    const handleDeleteSelected = () => {
      if (selectedVideos.size === 1) {
        setVideoToDelete(Array.from(selectedVideos)[0]);
      } else {
        setVideoToDelete("multiple");
      }
      setShowDeleteModal(true);
    };
  
    const confirmDelete = () => {
      const currentData = getCurrentData();
      
      if (videoToDelete === "multiple") {
        setCurrentData(currentData.filter((video) => !selectedVideos.has(video.id)));
      } else if (videoToDelete) {
        setCurrentData(currentData.filter((video) => video.id !== videoToDelete));
      }
  
      setSelectedVideos(new Set());
      setIsSelectionMode(false);
      setShowDeleteModal(false);
      setVideoToDelete(null);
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
    };
  
    const tabs = [
      { value: "links", label: "Links" },
      { value: "videos", label: "Videos" },
      { value: "articles", label: "Articles" },
    ];
  
    const tabContentProps = {
      selectedVideos,
      isSelectionMode,
      onTrashClick: handleTrashClick,
      onCheckboxChange: handleCheckboxChange,
      onSelectAll: handleSelectAll,
      onDeleteSelected: handleDeleteSelected,
      onCancel: cancelSelection,
    };
  
    return (
      <div ref={containerRef} className="w-full bg-white p-5 rounded-[16px] h-fit">
        <Tabs defaultValue="links" className="w-full" onValueChange={handleTabChange}>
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
            <LinksTabContent
              data={videos}
              contentType="links"
              {...tabContentProps}
            />
          </TabsContent>
  
          <TabsContent value="videos" className="mt-6">
            <VideosTabContent
              data={videoContent}
              contentType="videos"
              {...tabContentProps}
            />
          </TabsContent>
  
          <TabsContent value="articles" className="mt-6">
            <ArticlesTabContent
              data={articles}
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
                Are You Sure You Want to Delete This {activeTab === 'links' ? 'Video' : activeTab === 'videos' ? 'Video' : 'Article'}
              </AlertDialogTitle>
              <AlertDialogDescription className="text-center pt-2">
                This action will permanently remove the selected {activeTab === 'links' ? 'video' : activeTab === 'videos' ? 'video' : 'article'}.
                <br />
                This cannot be undone. Are you sure you want to continue?
              </AlertDialogDescription>
            </AlertDialogHeader>
          <AlertDialogFooter className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setShowDeleteModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} className="flex-1 bg-red-600 hover:bg-red-700">
              Delete
            </Button>
          </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  };
  
  export default VideoManagerTabs;