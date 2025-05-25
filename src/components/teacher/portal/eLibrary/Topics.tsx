import React, { useState, useRef, useEffect } from 'react';
import { Trash, Check, Plus } from 'lucide-react';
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
import { Input } from '@/components/ui/input';

// Type for a topic
interface Topic {
  id: string;
  name: string;
  checked: boolean;
}

export default function Topics() {
  // State for topics
  const [topics, setTopics] = useState<Topic[]>([
    { id: '1', name: 'Geometry', checked: false },
    { id: '2', name: 'Geometry', checked: false },
    { id: '3', name: 'Geometry', checked: false },
    { id: '4', name: 'Geometry', checked: false },
  ]);
  
  // State for new topic being added
  const [isAddingTopic, setIsAddingTopic] = useState(false);
  const [newTopicName, setNewTopicName] = useState('');
  
  // State for deletion modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [topicToDelete, setTopicToDelete] = useState<string | null>(null);
  
  // Reference for the new topic input
  const newTopicInputRef = useRef<HTMLInputElement>(null);
  
  // Calculate if any topics are selected
  const selectedTopics = topics.filter(topic => topic.checked);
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
  
  // Save the new topic
  const handleSaveTopic = () => {
    if (newTopicName.trim()) {
      setTopics([
        ...topics, 
        { 
          id: `topic-${Date.now()}`,
          name: newTopicName.trim(),
          checked: false 
        }
      ]);
    }
    setNewTopicName('');
    setIsAddingTopic(false);
  };
  
  // Handle topic checkbox toggle
  const handleTopicCheck = (id: string) => {
    setTopics(topics.map(topic => 
      topic.id === id ? { ...topic, checked: !topic.checked } : topic
    ));
  };
  
  // Select all topics
  const handleSelectAll = () => {
    const allSelected = topics.every(topic => topic.checked);
    setTopics(topics.map(topic => ({ ...topic, checked: !allSelected })));
  };
  
  // Delete selected topic(s)
  const handleDelete = () => {
    setTopics(topics.filter(topic => !topic.checked));
    setIsDeleteModalOpen(false);
  };
  
  // Show delete confirmation modal
  const showDeleteModal = () => {
    const selectedTopic = selectedTopics.length === 1 ? selectedTopics[0].name : null;
    setTopicToDelete(selectedTopic);
    setIsDeleteModalOpen(true);
  };
  
  // Handle click outside of the input field
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isAddingTopic &&
        newTopicInputRef.current &&
        !newTopicInputRef.current.contains(event.target as Node)
      ) {
        handleSaveTopic();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isAddingTopic, newTopicName]);

  return (
    <div className="max-w-[450px] w-full bg-white p-5 rounded-[16px] h-fit">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Topics</h2>
        <button 
          onClick={handleAddTopic}
          className="text-[#094989] font-[500] flex items-center" 
        >
          <Plus size={16} className="mr-1" />
          Add Topics
        </button>
      </div>
      
      {/* Selection Actions Bar */}
      {hasSelectedTopics && (
        <div className="bg-primary-blue-300 min-h-[59px] text-white p-2 rounded-md flex justify-between items-center mb-4">
          <span>{selectedTopics.length} Selected</span>
          <div className="flex space-x-3">
            <button 
              onClick={handleSelectAll}
              className="p-1  rounded border "
            >
              <Check size={18} />
            </button>
            <button 
              onClick={showDeleteModal}
              className="p-1  rounded border"
            >
              <Trash size={18} />
            </button>
          </div>
        </div>
      )}
      
      {/* Topics List */}
      <div className="space-y-3">
        {topics.map(topic => (
          <div 
            key={topic.id} 
            className="border rounded-[12px] min-h-[56px] p-3 bg-white  flex items-center"
          >
            <Input
              type="checkbox"
              checked={topic.checked}
              onChange={() => handleTopicCheck(topic.id)}
              className="h-4 w-4 rounded text-green-500 mr-3 border-gray-300"
            />
            <span className="text-[#506375]">{topic.name}</span>
          </div>
        ))}
        
        {/* Add New Topic Input */}
        {isAddingTopic && (
          <div className="border rounded-md p-3 bg-white flex items-center">
            <Input
              type="checkbox"
              disabled
              className="h-4 w-4 rounded mr-3 border-gray-300"
            />
            <Input
              ref={newTopicInputRef}
              type="text"
              value={newTopicName}
              onChange={(e) => setNewTopicName(e.target.value)}
              placeholder="Enter topic name"
              className="flex-1 outline-none text-gray-700"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSaveTopic();
                }
              }}
            />
          </div>
        )}
      </div>
      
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
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}