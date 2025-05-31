import { CreateUpdateAssessmentInput } from "./useTeacherCreateUpdateAssessment";
import { AssessmentType } from "@/types/assessment";

/**
 * Prepare assessment data for submission
 * This transforms the form data into the format expected by the API
 */
export function prepareAssessmentData(
  formData: any,
  assessmentType: AssessmentType,
  subjectId: string,
  termId: string,
  isDraft: boolean = false
): CreateUpdateAssessmentInput {
  // Normalize question data
  const questions = formData.questions.map((question: any, index: number) => {
    // Base question structure
    const baseQuestion = {
      name: question.name,
      questionType: question.questionType,
      orderIndex: index + 1,
      mediaType: question.mediaType || null,
      mediaUrl: question.mediaUrl || null,
      points: parseInt(question.points) || 0,
      hintText: question.hintText || null,
      options: [],
    };

    // Handle different question types
    switch (question.questionType) {
      case "MULTIPLE_CHOICE":
        return {
          ...baseQuestion,
          options: question.options.map((opt: any) => ({
            id: opt.id,
            text: opt.text,
          })),
          correctAnswer: question.correctAnswer ? {
            id: question.correctAnswer.id,
            text: question.correctAnswer.text,
          } : null,
        };
      case "TRUE_FALSE":
        return {
          ...baseQuestion,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswer: question.correctAnswer ? {
            id: question.correctAnswer.id,
            text: question.correctAnswer.text,
          } : null,
        };
      case "ESSAY":
      case "COMPLETION":
        return {
          ...baseQuestion,
          options: [],
          correctAnswer: null,
        };
      case "MATCHING":
        return {
          ...baseQuestion,
          options: question.options.map((opt: any) => ({
            id: opt.id,
            text: opt.text,
          })),
        };
      default:
        return baseQuestion;
    }
  });

  // Format the due date correctly
  let dueDate = formData.dueDate;
  if (formData.dueTime) {
    // Combine date and time if they're separate
    const [hours, minutes] = formData.dueTime.split(":");
    const date = new Date(formData.dueDate);
    date.setHours(parseInt(hours), parseInt(minutes));
    dueDate = date.toISOString();
  } else if (!(dueDate instanceof Date) && !dueDate.includes("Z")) {
    // If it's not already an ISO string, convert it
    dueDate = new Date(dueDate).toISOString();
  }
  
  // Properly process assignee IDs to ensure no null values are included
  const processedAssigneeIds = [];
  if (formData.assigneeIds && Array.isArray(formData.assigneeIds)) {
    for (const assignee of formData.assigneeIds) {
      if (assignee && typeof assignee === 'object' && assignee.id) {
        processedAssigneeIds.push(assignee.id);
      } else if (typeof assignee === 'string') {
        processedAssigneeIds.push(assignee);
      }
    }
  }

  // Build the complete assessment input
  return {
    id: formData.id || null,
    name: formData.name,
    type: assessmentType,
    subjectId,
    termId,
    dueDate,
    // Correctly map frontend's classArmIds to backend's expected classLevelIds
    classLevelIds: Array.isArray(formData.classArmIds) 
      ? formData.classArmIds 
      : formData.classArmIds ? [formData.classArmIds] : [],
    assigneeIds: processedAssigneeIds, // Use our filtered array without null values
    points: parseInt(formData.totalPoints || formData.points) || 0,
    isDraft,
    notificationChannels: formData.notificationChannels || ["IN_APP"],
    scheduledPublishDate: formData.scheduledPublishDate,
    scheduledPublishTime: formData.scheduledPublishTime,
    questions,
  };
}
