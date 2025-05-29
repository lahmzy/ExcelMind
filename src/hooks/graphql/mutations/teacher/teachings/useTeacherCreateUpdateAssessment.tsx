import { useMutation } from '@apollo/client';
import { TEACHER_UPDATE_CREATE_ASSESSMENT } from './mutation';
import { toast } from 'sonner';
import { AssessmentType } from "@/types/assessment";

// Define types for assessment questions based on the question type
type AssessmentQuestionOption = {
  id: string;
  text: string;
};

type AssessmentQuestion = {
  name: string;
  questionType: 'MULTIPLE_CHOICE' | 'TRUE_FALSE' | 'ESSAY' | 'MATCHING' | 'COMPLETION';
  orderIndex: number;
  mediaType?: 'IMAGE' | 'VIDEO' | null;
  mediaUrl?: string | null;
  points: number;
  hintText?: string | null;
  options: AssessmentQuestionOption[];
  correctAnswer?: AssessmentQuestionOption | null;
};

// Input type for the mutation
export type CreateUpdateAssessmentInput = {
  id?: string | null; // null for create, string for update
  name: string;
  type: AssessmentType;
  subjectId: string;
  termId: string;
  dueDate: string;
  classLevelIds: string[];
  assigneeIds: string[];
  points: number;
  isDraft: boolean;
  notificationChannels: string[];
  scheduledPublishDate?: string;
  scheduledPublishTime?: string;
  questions: AssessmentQuestion[];
};

type CreateUpdateAssessmentResponse = {
  message: string;
  status: 'success' | 'error';
  data?: {
    id: string;
  };
};

type MutationResponse = {
  teacher_createUpdateAssessment: CreateUpdateAssessmentResponse;
};

/**
 * Hook for creating or updating assessments (assignments, exams, tests, quizzes, CA)
 * @param onSuccess - Callback function to execute after successful mutation
 * @param onError - Callback function to execute after error
 */
export function useTeacherCreateUpdateAssessment(
  onSuccess?: (data: CreateUpdateAssessmentResponse) => void,
  onError?: (error: any) => void
) {
  const [createUpdateAssessment, { loading, error }] = useMutation<MutationResponse>(TEACHER_UPDATE_CREATE_ASSESSMENT, {
    onCompleted: (data) => {
      const response = data.teacher_createUpdateAssessment;
      
      if (response.status === 'success') {
        toast.success(response.message);
        if (onSuccess) onSuccess(response);
      } else {
        toast.error(response.message);
        if (onError) onError(response);
      }
    },
    onError: (err) => {
      toast.error('Failed to save assessment');
      console.error('Assessment mutation error:', err);
      if (onError) onError(err);
    }
  });

  /**
   * Submit assessment data to the server
   * @param input - Assessment data to submit
   * @returns Promise that resolves to the mutation response
   */
  const submitAssessment = async (input: CreateUpdateAssessmentInput) => {
    try {
      const result = await createUpdateAssessment({
        variables: {
          input
        }
      });
      return result.data?.teacher_createUpdateAssessment;
    } catch (err) {
      console.error('Error submitting assessment:', err);
      throw err;
    }
  };

  return {
    submitAssessment,
    loading,
    error
  };
}
