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
import { Input } from "@/components/ui/input";
import { TEACHER_CREATE_LIBRARY_TOPIC } from "@/hooks/graphql/mutations/eLibrary/create-topic";
import { TEACHER_DELETE_LIBRARY_TOPIC } from "@/hooks/graphql/mutations/eLibrary/delete-topics";
import useStudentGetLibraryTopics from "@/hooks/graphql/queries/student/e-library/useStudentGetLibraryTopics";
import useTeacherGetLibraryTopics from "@/hooks/graphql/queries/teacher/eLibrary/useTeacherGetLibraryTopics";
import { useApolloClient, useMutation } from "@apollo/client";
import { Check, Loader, Plus, Trash } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// Type for a topic
// Type for a topic
interface Topic {
  id: string;
  name: string;
}

interface TopicsProps {
  onTopicChange?: (topicId: string | null) => void;
}

export default function Topics({ onTopicChange }: TopicsProps) {
  const param = useParams();
  const subjectId: string = Array.isArray(param?.subject) ? param.subject[0] : param?.subject || "";
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  // Get topics from API
  const {
    loading: loadingTopics,
    error: errorTopic,
    topics: topicsData,
  } = useStudentGetLibraryTopics({subjectId: subjectId });

  // Extract topics from API response
  const apiTopics = topicsData || [];

  // State for topics
  const [topics, setTopics] = useState<Topic[]>([]);

  // Update topics when API data changes
  useEffect(() => {
    if (apiTopics.length > 0) {
      setTopics(apiTopics);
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
      </div>

      {/* Topics List */}
      <div className="space-y-3">
        {topics.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No topics found.
          </div>
        ) : (
          topics.map((topic) => (
            <div
              key={topic.id}
              className={`border rounded-[12px] min-h-[56px] p-3 bg-white flex items-center cursor-pointer transition-colors ${
                activeTopic === topic.id ? "border-primary-blue-300 border-2" : "border-gray-200"
              }`}
              onClick={() => handleTopicSelect(topic.id)}
            >
              <span className="text-[#506375] capitalize">{topic.name}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}