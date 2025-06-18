import { useMutation } from '@apollo/client';
import { TEACHER_UPDATE_ASSESSMENT_SETTINGS } from './mutation';
import { toast } from 'sonner';

// Settings update input type
export type UpdateAssessmentSettingsInput = {
  id: string | null;
  showAnswersImmediatelyAfterGrading?: boolean | null;
  showAnswersImmediatelyAfterSelection?: boolean | null;
  stopAcceptingSubmissions?: boolean | null;
};

type UpdateAssessmentSettingsResponse = {
  message: string;
  status: 'success' | 'error';
};

type MutationResponse = {
  teacher_updateAssessmentSettings: UpdateAssessmentSettingsResponse;
};

/**
 * Hook for updating assessment settings
 * @param onSuccess - Callback function to execute after successful mutation
 * @param onError - Callback function to execute after error
 */
export function useTeacherUpdateAssessmentSettings(
  onSuccess?: (data: UpdateAssessmentSettingsResponse) => void,
  onError?: (error: any) => void
) {
  const [updateSettings, { loading, error }] = useMutation<MutationResponse>(TEACHER_UPDATE_ASSESSMENT_SETTINGS, {
    onCompleted: (data) => {
      const response = data.teacher_updateAssessmentSettings;
      
      if (response.status === 'success') {
        toast.success(response.message);
        if (onSuccess) onSuccess(response);
      } else {
        toast.error(response.message);
        if (onError) onError(response);
      }
    },
    onError: (error) => {
      toast.error('Failed to update assessment settings: ' + error.message);
      if (onError) onError(error);
    },
  });

  const saveSettings = async (input: UpdateAssessmentSettingsInput) => {
    try {
      const result = await updateSettings({
        variables: {
          input,
        },
      });
      return result.data?.teacher_updateAssessmentSettings;
    } catch (error) {
      console.error('Error updating assessment settings:', error);
      throw error;
    }
  };

  return {
    saveSettings,
    loading,
    error,
  };
}
