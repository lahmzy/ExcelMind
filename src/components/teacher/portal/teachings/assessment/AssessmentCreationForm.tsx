import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { useAssessmentManagement } from '@/hooks/graphql/mutations/teacher/teachings/useAssessmentManagement';
import { AssessmentType } from '@/types/assessment';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { useEffect } from 'react';

// Assessment question schema
const questionSchema = z.object({
  name: z.string().min(1, { message: 'Question is required' }),
  questionType: z.enum(['MULTIPLE_CHOICE', 'TRUE_FALSE', 'ESSAY', 'MATCHING', 'COMPLETION']),
  points: z.string().or(z.number()).transform(val => Number(val)),
  mediaType: z.enum(['IMAGE', 'VIDEO']).nullable().optional(),
  mediaUrl: z.string().nullable().optional(),
  hintText: z.string().nullable().optional(),
  options: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
    })
  ).optional().default([]),
  correctAnswer: z.object({
    id: z.string(),
    text: z.string(),
  }).nullable().optional(),
});

// Form schema
const formSchema = z.object({
  id: z.string().nullable().optional(),
  name: z.string().min(1, { message: 'Assessment name is required' }),
  dueDate: z.string().min(1, { message: 'Due date is required' }),
  dueTime: z.string().min(1, { message: 'Due time is required' }),
  classLevelIds: z.array(z.string()).min(1, { message: 'At least one class is required' }),
  assigneeIds: z.array(z.string()).optional().default([]),
  totalPoints: z.string().or(z.number()).transform(val => Number(val)),
  notificationChannels: z.array(z.string()).default(['IN_APP']),
  questions: z.array(questionSchema).min(1, { message: 'At least one question is required' }),
});

type FormValues = z.infer<typeof formSchema>;

type AssessmentCreationFormProps = {
  assessmentType: AssessmentType;
  subjectId: string;
  termId: string;
  initialData?: any; // For editing existing assessments
};

export default function AssessmentCreationForm({
  assessmentType,
  subjectId,
  termId,
  initialData,
}: AssessmentCreationFormProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('details');
  const [showAnswersAfterGrading, setShowAnswersAfterGrading] = useState(false);
  const [showAnswersAfterSelection, setShowAnswersAfterSelection] = useState(false);
  const [stopAcceptingSubmissions, setStopAcceptingSubmissions] = useState(false);
  
  // Get assessment management hook
  const { createOrUpdateAssessment, loading } = useAssessmentManagement();

  // Form setup
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: null,
      name: '',
      dueDate: '',
      dueTime: '',
      classLevelIds: [],
      assigneeIds: [],
      totalPoints: 0,
      notificationChannels: ['IN_APP'],
      questions: [],
    },
  });

  // Load initial data if editing
  useEffect(() => {
    if (initialData) {
      // Transform API data to form format
      const formattedData = {
        id: initialData.id,
        name: initialData.name,
        dueDate: new Date(initialData.dueDate).toISOString().split('T')[0],
        dueTime: new Date(initialData.dueDate).toTimeString().split(' ')[0].substring(0, 5),
        classLevelIds: initialData.classLevelIds,
        assigneeIds: initialData.assigneeIds,
        totalPoints: initialData.points,
        notificationChannels: initialData.notificationChannels,
        questions: initialData.questions.map((q: any) => ({
          name: q.name,
          questionType: q.questionType,
          points: q.points,
          mediaType: q.mediaType,
          mediaUrl: q.mediaUrl,
          hintText: q.hintText,
          options: q.options,
          correctAnswer: q.correctAnswer,
        })),
      };
      
      // Set form values
      form.reset(formattedData);
      
      // Set settings values
      if (initialData.settings) {
        setShowAnswersAfterGrading(initialData.settings.showAnswersImmediatelyAfterGrading || false);
        setShowAnswersAfterSelection(initialData.settings.showAnswersImmediatelyAfterSelection || false);
        setStopAcceptingSubmissions(initialData.settings.stopAcceptingSubmissions || false);
      }
    }
  }, [initialData, form]);

  async function onSubmit(values: FormValues) {
    try {
      // Save as draft or publish
      const isDraft = false; // Can be controlled by a UI element
      
      // Collect settings
      const settings = {
        showAnswersImmediatelyAfterGrading: showAnswersAfterGrading,
        showAnswersImmediatelyAfterSelection: showAnswersAfterSelection,
        stopAcceptingSubmissions: stopAcceptingSubmissions,
      };
      
      // Submit the assessment
      const result = await createOrUpdateAssessment(
        values,
        assessmentType,
        subjectId,
        termId,
        isDraft,
        settings
      );
      
      if (result?.status === 'success') {
        // Navigate back to the assessment list
        const returnPath = `/teacher/teachings/${subjectId}/assessments`;
        toast.success('Assessment saved successfully');
        router.push(returnPath);
      }
    } catch (error) {
      console.error('Error saving assessment:', error);
      toast.error('Failed to save assessment');
    }
  }

  const addQuestion = () => {
    const currentQuestions = form.getValues('questions') || [];
    form.setValue('questions', [
      ...currentQuestions,
      {
        name: '',
        questionType: 'MULTIPLE_CHOICE',
        points: 0,
        options: [
          { id: `opt1-${Date.now()}`, text: '' },
          { id: `opt2-${Date.now()}`, text: '' },
        ],
        correctAnswer: null,
      },
    ]);
  };

  const handleSaveDraft = async () => {
    const values = form.getValues();
    try {
      const result = await createOrUpdateAssessment(
        values,
        assessmentType,
        subjectId,
        termId,
        true, // Save as draft
        {
          showAnswersImmediatelyAfterGrading: showAnswersAfterGrading,
          showAnswersImmediatelyAfterSelection: showAnswersAfterSelection,
          stopAcceptingSubmissions: stopAcceptingSubmissions,
        }
      );
      
      if (result?.status === 'success') {
        toast.success('Draft saved successfully');
      }
    } catch (error) {
      console.error('Error saving draft:', error);
      toast.error('Failed to save draft');
    }
  };

  return (
    <div className="container py-6">
      <h1 className="text-2xl font-bold mb-4">
        {initialData ? 'Edit' : 'Create'} {assessmentType.charAt(0) + assessmentType.slice(1).toLowerCase()}
      </h1>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="details">Assessment Details</TabsTrigger>
          <TabsTrigger value="questions">Questions</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <TabsContent value="details" className="space-y-4">
              {/* Assessment details fields */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Assessment Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter assessment name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {/* Add due date, class selection, etc. */}
              {/* ... */}
            </TabsContent>
            
            <TabsContent value="questions" className="space-y-4">
              {/* Questions management */}
              <div className="space-y-4">
                {form.watch('questions')?.map((_, index) => (
                  <div key={index} className="border p-4 rounded-md">
                    {/* Question fields */}
                    {/* ... */}
                  </div>
                ))}
                
                <Button type="button" variant="outline" onClick={addQuestion}>
                  Add Question
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="settings" className="space-y-4">
              {/* Settings toggles */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Show answers after grading</h3>
                    <p className="text-sm text-gray-500">Students can see correct answers after their submission is graded</p>
                  </div>
                  <Switch
                    checked={showAnswersAfterGrading}
                    onCheckedChange={setShowAnswersAfterGrading}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Show answers after selection</h3>
                    <p className="text-sm text-gray-500">Students see if their answer is correct immediately after selecting</p>
                  </div>
                  <Switch
                    checked={showAnswersAfterSelection}
                    onCheckedChange={setShowAnswersAfterSelection}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Stop accepting submissions</h3>
                    <p className="text-sm text-gray-500">No more submissions will be accepted</p>
                  </div>
                  <Switch
                    checked={stopAcceptingSubmissions}
                    onCheckedChange={setStopAcceptingSubmissions}
                  />
                </div>
              </div>
            </TabsContent>
            
            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={handleSaveDraft} disabled={loading}>
                Save as Draft
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Publish Assessment'}
              </Button>
            </div>
          </form>
        </Form>
      </Tabs>
    </div>
  );
}
