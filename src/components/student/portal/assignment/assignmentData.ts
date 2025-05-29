import { StudentAssignmentQuestionType } from "@/hooks/graphql/queries/student/assignment/useStudentGetAssignments";

export interface QuestionWithSolution extends Omit<StudentAssignmentQuestionType, "questionType"> {
  questionType: "mcq";
  correct: string;
  selected: string
}

export const subjects = [
  { label: "Mathematics", value: "mathematics" },
  { label: "English", value: "english" },
  { label: "Geography", value: "geography" },
  { label: "History", value: "history" },
  { label: "Physics", value: "physics" },
];

export const assignmentTabsLabel = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "New",
    value: "new",
  },
  {
    label: "Completed",
    value: "completed",
  },
];

export const assignments = [
  {
    title: "Assignment One",
    questionsNumber: 36,
    daysLeft: 4,
    isCompleted: false,
  },
  {
    title: "Assignment Two",
    questionsNumber: 36,
    daysLeft: 4,
    isCompleted: true,
  },
  {
    title: "Assignment Three",
    questionsNumber: 36,
    daysLeft: 12,
    isCompleted: false,
  },
];

// Questions payload before answers have been added


export const assignmentQuestions: StudentAssignmentQuestionType[] = [
  {
    id: "1",
    mediaType: undefined,
    mediaUrl: undefined,
    name: "A rectangular garden has a length that is 5 meters longer than its width. If the perimeter of the garden is 34 meters, what are the dimensions of the garden?",
    options: [
      { text: "Width = 5 meters, Length = 10 meters", id: "a" },
      { text: "Width = 6 meters, Length = 11 meters", id: "b" },
      { text: "Width = 7 meters, Length = 12 meters", id: "c" },
      { text: "Width = 8 meters, Length = 13 meters", id: "d" },
    ],
    orderIndex: 1,
    questionType: "mcq",
  },
  {
    id: "2",
    mediaType: undefined,
    mediaUrl: undefined,
    name: "Solve for y: 2y + 7 = 19. What is the value of y?",
    options: [
      { text: "y = 6", id: "a" },
      { text: "y = 7", id: "b" },
      { text: "y = 12", id: "c" },
      { text: "y = 4", id: "d" },
    ],
    orderIndex: 2,
    questionType: "mcq",
  },
  {
    id: "3",
    mediaType: undefined,
    mediaUrl: undefined,
    name: "Describe how photosynthesis in plants converts light energy into chemical energy.",
    options: [],
    orderIndex: 5,
    questionType: "essay",
  },
  {
    id: "4",
    mediaType: undefined,
    mediaUrl: undefined,
    name: "Explain the principle of conservation of energy and provide an everyday example of its application.",
    options: [],
    orderIndex: 4,
    questionType: "essay",
  },
  {
    id: "5",
    mediaType: undefined,
    mediaUrl: undefined,
    name: "The angles of a triangle are in the ratio 2 : 3 : 4. What is the measure of the largest angle?",
    options: [
      { text: "40°", id: "a" },
      { text: "60°", id: "b" },
      { text: "80°", id: "c" },
      { text: "100°", id: "d" },
    ],
    orderIndex: 3,
    questionType: "mcq",
  },
];



export const questionsWithSolutions: QuestionWithSolution[] = [
  {
    id: "1",
    mediaType: undefined,
    mediaUrl: undefined,
    name: "A rectangular garden has a length that is 5 meters longer than its width. If the perimeter of the garden is 34 meters, what are the dimensions of the garden?",
    options: [
      { text: "Width = 5 meters, Length = 10 meters", id: "a" },
      { text: "Width = 6 meters, Length = 11 meters", id: "b" },
      { text: "Width = 7 meters, Length = 12 meters", id: "c" },
      { text: "Width = 8 meters, Length = 13 meters", id: "d" },
    ],
    orderIndex: 1,
    questionType: "mcq",
    correct: "a",
    selected: "a"
  },
  {
    id: "2",
    mediaType: undefined,
    mediaUrl: undefined,
    name: "Solve for y: 2y + 7 = 19. What is the value of y?",
    options: [
      { text: "y = 6",  id: "a" },
      { text: "y = 7",  id: "b" },
      { text: "y = 12", id: "c" },
      { text: "y = 4",  id: "d" },
    ],
    orderIndex: 2,
    questionType: "mcq",
    correct: "a",
    selected: "a"
  },
  {
    id: "3",
    mediaType: undefined,
    mediaUrl: undefined,
    name: "The angles of a triangle are in the ratio 2 : 3 : 4. What is the measure of the largest angle?",
    options: [
      { text: "40°",  id: "a" },
      { text: "60°",  id: "b" },
      { text: "80°",  id: "c" },
      { text: "100°", id: "d" },
    ],
    orderIndex: 3,
    questionType: "mcq",
    correct: "c",
    selected: "a"
  },
];


