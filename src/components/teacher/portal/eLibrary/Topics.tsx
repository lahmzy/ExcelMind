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
import { Input } from "@/components/ui/input";
import { TEACHER_CREATE_LIBRARY_TOPIC } from "@/hooks/graphql/mutations/eLibrary/create-topic";
import { TEACHER_DELETE_LIBRARY_TOPIC } from "@/hooks/graphql/mutations/eLibrary/delete-topics";
import useTeacherGetLibraryTopics from "@/hooks/graphql/queries/teacher/eLibrary/useTeacherGetLibraryTopics";
import { useApolloClient, useMutation } from "@apollo/client";
import { Add } from "iconsax-react";
import { Check, Loader, Plus, Trash } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// Type for a topic
// Type for a topic
interface Topic {
  id: string;
  name: string;
  checked: boolean;
}

interface TopicsProps {
  onTopicChange?: (topicId: string | null) => void;
}

export default function Topics({ onTopicChange }: TopicsProps) {
  const param = useParams();
  const subject: string = Array.isArray(param?.subject) ? param.subject[0] : param?.subject || "";
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  // Get topics from API
  const {
    loading: loadingTopics,
    error: errorTopic,
    data: topicsData,
  } = useTeacherGetLibraryTopics({
    subjectId: subject,
  });

  const client = useApolloClient();

  // Delete topic mutation
  const [deleteTopic, { loading: deleteLoading, error: deleteError }] = useMutation(TEACHER_DELETE_LIBRARY_TOPIC, {
    onCompleted: (data) => {
      toast.success("Topics deleted successfully");
      // Remove deleted topics from local state
      const deletedIds = selectedTopics.map((topic) => topic.id);
      setTopics((prevTopics) => prevTopics.filter((topic) => !deletedIds.includes(topic.id)));
      setIsDeleteModalOpen(false);
    },
    onError: (error) => {
      toast.error(error.message);
      setIsDeleteModalOpen(false);
    },
  });

  // Extract topics from API response
  const apiTopics = topicsData || [];

  // State for topics with selection functionality
  const [topics, setTopics] = useState<Topic[]>([]);

  // Update topics when API data changes
  useEffect(() => {
    if (apiTopics.length > 0) {
      const topicsWithSelection = apiTopics.map((topic) => ({
        ...topic,
        checked: false, // Add selection state to API data
      }));
      setTopics(topicsWithSelection);
    }
  }, [apiTopics]);

  useEffect(() => {
    if (topics.length > 0 && !activeTopic) {
      const firstTopicId = topics[0].id;
      setActiveTopic(firstTopicId);
      onTopicChange?.(firstTopicId); // Notify parent on initial load
    }
  }, [topics, activeTopic, onTopicChange]);

  const handleTopicSelect = (topicId: string) => {
    setActiveTopic(topicId);
    onTopicChange?.(topicId); // Notify parent component
  };

  // Create topic mutation
  const [createTopic, { loading: createLoading, error: createError }] = useMutation(TEACHER_CREATE_LIBRARY_TOPIC, {
    onCompleted: (data) => {
      toast.success(`Topic created: ${data.teacher_createLibraryTopic.name}`);
      client.refetchQueries({
        include: ["Teacher_getLibraryTopics"], // The operation name from your query
      });
      // Add the new topic to local state
      const newTopic = {
        ...data.teacher_createLibraryTopic,
        checked: false,
      };
      setTopics((prevTopics) => [...prevTopics, newTopic]);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // State for new topic being added
  const [isAddingTopic, setIsAddingTopic] = useState(false);
  const [newTopicName, setNewTopicName] = useState("");

  // State for deletion modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [topicToDelete, setTopicToDelete] = useState<string | null>(null);

  // Reference for the new topic input
  const newTopicInputRef = useRef<HTMLInputElement>(null);

  // Calculate if any topics are selected
  const selectedTopics = topics.filter((topic) => topic.checked);
  const hasSelectedTopics = selectedTopics.length > 0;

  // Handle adding a new topic
  const handleAddTopic = () => {
    setIsAddingTopic(true);
    // Focus the input after the state update
    setTimeout(() => {
      if (newTopicInputRef.current) {
        newTopicInputRef.current.focus();
      }
    }, 0);
  };

  // Save the new topic via API
  const handleSaveTopic = () => {
    if (newTopicName.trim()) {
      createTopic({
        variables: {
          input: {
            name: newTopicName.trim(),
            subjectId: param?.subject,
          },
        },
      });
    }
    setNewTopicName("");
    setIsAddingTopic(false);
  };

  // Handle topic checkbox toggle
  const handleTopicCheck = (id: string) => {
    setTopics(topics.map((topic) => (topic.id === id ? { ...topic, checked: !topic.checked } : topic)));
  };

  // Select all topics
  const handleSelectAll = () => {
    const allSelected = topics.every((topic) => topic.checked);
    setTopics(topics.map((topic) => ({ ...topic, checked: !allSelected })));
  };

  // Delete selected topic(s) using real API
  const handleDelete = () => {
    const selectedIds = selectedTopics.map((topic) => topic.id);

    if (selectedIds.length > 0) {
      deleteTopic({
        variables: {
          input: { ids: selectedIds },
        },
      });
      // Don't close modal here - let the onCompleted/onError callbacks handle it
    }
  };

  // Show delete confirmation modal
  const showDeleteModal = () => {
    const selectedTopic = selectedTopics.length === 1 ? selectedTopics[0].name : null;
    setTopicToDelete(selectedTopic);
    setIsDeleteModalOpen(true);
  };

  // Handle click outside to save topic or cancel selection
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Handle adding topic input
      if (isAddingTopic && newTopicInputRef.current && !newTopicInputRef.current.contains(event.target as Node)) {
        handleSaveTopic();
      }

      // Handle canceling selection state
      if (hasSelectedTopics) {
        const selectionBar = document.querySelector(".bg-primary-blue-300");
        const topicItems = document.querySelectorAll("[data-topic-item]");
        const clickedElement = event.target as Node;

        // Check if click is outside selection bar and topic items
        const isOutsideSelection = selectionBar && !selectionBar.contains(clickedElement);
        const isOutsideTopicItems = Array.from(topicItems).every((item) => !item.contains(clickedElement));

        // Don't clear selections if clicking on action buttons (trash, select all)
        const isActionButton = (event.target as Element).closest("button[data-action]");

        if (isOutsideSelection && isOutsideTopicItems && !isActionButton) {
          // Clear all selections
          setTopics(topics.map((topic) => ({ ...topic, checked: false })));
        }
      }
    };

    // document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAddingTopic, newTopicName, hasSelectedTopics, topics]);

  // Loading state
  if (loadingTopics) {
    return (
      <div className="max-w-[450px] w-full bg-white p-5 rounded-[16px] h-fit">
        <div className="flex justify-center items-center h-32">
          <div className="text-gray-500">Loading topics...</div>
        </div>
      </div>
    );
  }

  // Error state
  if (errorTopic) {
    return (
      <div className="max-w-[450px] w-full bg-white p-5 rounded-[16px] h-fit">
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">Error loading topics: {errorTopic.message}</div>
        </div>
      </div>
    );
  }

  return (
    <div className=" md:max-w-[450px] w-full bg-white p-5 rounded-[16px] h-fit">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Topics</h2>
        <button onClick={handleAddTopic} className="text-[#094989] font-[500] flex items-center gap-2" disabled={createLoading}>
          <Plus size={16} className="mr-1" />
          Add Topics
          {createLoading && <Loader size={14} className="animate-spin" />}
        </button>
      </div>

      {/* Selection Actions Bar */}
      {hasSelectedTopics && (
        <div className="bg-primary-blue-300 min-h-[59px] text-white p-2 rounded-md flex justify-between items-center mb-4">
          <span>{selectedTopics.length} Selected</span>
          <div className="flex space-x-3">
            <button onClick={handleSelectAll} className="p-1 rounded border" data-action="select-all">
              <Check size={18} />
            </button>
            <button onClick={showDeleteModal} className="p-1 rounded border" disabled={deleteLoading} data-action="delete">
              {deleteLoading ? <Loader size={18} className="animate-spin" /> : <Trash size={18} />}
            </button>
          </div>
        </div>
      )}

      {/* Topics List */}
      <div className="space-y-3">
        {topics.length === 0 && !isAddingTopic && !createLoading ? (
          <div className="text-center text-gray-500 py-8">
            No topics found. Click &quot;Add Topics&quot; to create your first topic.
          </div>
        ) : (
          topics.map((topic) => (
            <div
              key={topic.id}
              className={`border rounded-[12px] min-h-[56px] p-3 bg-white flex items-center cursor-pointer transition-colors ${
                activeTopic === topic.id ? "border-primary-blue-300 border-2" : "border-gray-200"
              }`}
              data-topic-item
              onClick={() => handleTopicSelect(topic.id)}
            >
              <Input
                type="checkbox"
                checked={topic.checked}
                onChange={(e) => {
                  e.stopPropagation(); // Prevent topic selection when clicking checkbox
                  handleTopicCheck(topic.id);
                }}
                className="h-4 w-4 rounded text-green-500 mr-3 border-gray-300"
              />
              <span className="text-[#506375] capitalize">{topic.name}</span>
            </div>
          ))
        )}

        {/* Add New Topic Input */}
        {isAddingTopic && (
          <div className="border rounded-md p-3 bg-white flex items-center">
            <Input type="checkbox" disabled className="h-4 w-4 rounded mr-3 border-gray-300" />
            <Input
              ref={newTopicInputRef}
              type="text"
              value={newTopicName}
              onChange={(e) => setNewTopicName(e.target.value)}
              placeholder="Enter topic name"
              className="flex-1 outline-none text-gray-700"
              disabled={createLoading}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSaveTopic();
                }
              }}
            />
            <Button
              disabled={createLoading}
              onClick={handleSaveTopic}
              className="h-auto py-2 px-3 ml-3 bg-primary-blue-300 text-white"
            >
              <Add color="#FFF" size={16} />
            </Button>
          </div>
        )}

        {createLoading && (
          <div className="border rounded-md p-3 bg-white flex items-center">
            <Input type="checkbox" disabled className="h-4 w-4 rounded mr-3 border-gray-300" />
            <Input
              ref={newTopicInputRef}
              type="text"
              value={newTopicName}
              onChange={(e) => setNewTopicName(e.target.value)}
              placeholder="Saving..."
              className="flex-1 outline-none text-gray-700"
              disabled={createLoading}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSaveTopic();
                }
              }}
            />
          </div>
        )}
      </div>

      {/* Show create error if any */}
      {createError && <div className="mt-2 text-red-500 text-sm">Error creating topic: {createError.message}</div>}

      {/* Show delete error if any */}
      {deleteError && <div className="mt-2 text-red-500 text-sm">Error deleting topic: {deleteError.message}</div>}

      {/* Delete Confirmation Modal */}
      <AlertDialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Topic?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will permanently remove the topic {topicToDelete ? `"${topicToDelete}"` : "(multiple topics)"}
              along with all associated materials (Links, Videos, and Articles).
              <div className="mt-2">
                <span className="flex items-center text-amber-500">
                  ⚠️ This cannot be undone. Are you sure you want to continue?
                </span>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white text-gray-700 border-gray-300">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white" disabled={deleteLoading}>
              {deleteLoading ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
