import { CreateUpdateAssessmentInput, useTeacherCreateUpdateAssessment } from './useTeacherCreateUpdateAssessment';
import { UpdateAssessmentSettingsInput, useTeacherUpdateAssessmentSettings } from './useTeacherUpdateAssessmentSettings';
import { prepareAssessmentData } from './assessmentUtils';
import { AssessmentType } from '@/types/assessment';

/**
 * Hook that combines assessment creation/update and settings management
 * Provides a unified interface for components to create and update assessments
 */
export function useAssessmentManagement() {
  const { submitAssessment, loading: submitting } = useTeacherCreateUpdateAssessment();
  const { saveSettings, loading: savingSettings } = useTeacherUpdateAssessmentSettings();

  /**
   * Save a complete assessment (both content and settings)
   * @param assessmentData - Assessment data to save
   * @param settings - Optional settings to apply to the assessment
   */
  const saveAssessment = async (
    assessmentData: CreateUpdateAssessmentInput,
    settings?: {
      showAnswersImmediatelyAfterGrading?: boolean;
      showAnswersImmediatelyAfterSelection?: boolean;
      stopAcceptingSubmissions?: boolean;
    }
  ) => {
    try {
      // First save the assessment content
      const result = await submitAssessment(assessmentData);
      
      // If successful and we have settings to save, save those too
      if (result?.status === "success" && settings && result.data?.id) {
        await saveSettings({
          id: result.data.id,
          ...settings,
        });
      }
      
      return result;
    } catch (error) {
      console.error("Error in assessment management:", error);
      throw error;
    }
  };

  /**
   * Create or update an assessment from form data
   * @param formData - Form data to transform and save
   * @param assessmentType - Type of assessment (ASSIGNMENT, EXAM, TEST, QUIZ, CA)
   * @param subjectId - Subject ID for the assessment
   * @param termId - Term ID for the assessment
   * @param isDraft - Whether to save as a draft
   * @param settings - Optional settings to apply
   */
  const createOrUpdateAssessment = async (
    formData: any,
    assessmentType: AssessmentType,
    subjectId: string,
    termId: string,
    isDraft: boolean = false,
    settings?: {
      showAnswersImmediatelyAfterGrading?: boolean;
      showAnswersImmediatelyAfterSelection?: boolean;
      stopAcceptingSubmissions?: boolean;
    }
  ) => {
    // Prepare the data in the format required by the API
    const assessmentData = prepareAssessmentData(
      formData,
      assessmentType,
      subjectId,
      termId,
      isDraft
    );
    
    // Save the assessment and settings
    return await saveAssessment(assessmentData, settings);
  };

  return {
    saveAssessment,
    createOrUpdateAssessment,
    loading: submitting || savingSettings,
  };
}
