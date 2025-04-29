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
export const assignmentQuestions = [
  {
    id: 1,
    title: "A rectangular garden has a length that is 5 meters longer than its width. If the perimeter of the garden is 34 meters, what are the dimensions of the garden?",
    options: [
      { label: "Width = 5 meters, Length = 10 meters", value: "a" },
      { label: "Width = 6 meters, Length = 11 meters", value: "b" },
      { label: "Width = 7 meters, Length = 12 meters", value: "c" },
      { label: "Width = 8 meters, Length = 13 meters", value: "d" },
    ],
  },
  {
    id: 2,
    title: "Solve for y: 2y + 7 = 19. What is the value of y?",
    options: [
      { label: "y = 6",  value: "a" },
      { label: "y = 7",  value: "b" },
      { label: "y = 12", value: "c" },
      { label: "y = 4",  value: "d" },
    ],
  },
  {
    id: 3,
    title: "The angles of a triangle are in the ratio 2 : 3 : 4. What is the measure of the largest angle?",
    options: [
      { label: "40°",  value: "a" },
      { label: "60°",  value: "b" },
      { label: "80°",  value: "c" },
      { label: "100°", value: "d" },
    ],
  },
];

export const questionsWithSolutions = [
  {
    id:1,
    title: "A rectangular garden has a length that is 5 meters longer than its width. If the perimeter of the garden is 34 meters, what are the dimensions of the garden?",
    options: [
      { label: "Width = 5 meters, Length = 10 meters", value: "a" },
      { label: "Width = 6 meters, Length = 11 meters", value: "b" },
      { label: "Width = 7 meters, Length = 12 meters", value: "c" },
      { label: "Width = 8 meters, Length = 13 meters", value: "d" },
    ],
    correct: "a",
  },
  {
    id:2,
    title: "Solve for y: 2y + 7 = 19. What is the value of y?",
    options: [
      { label: "y = 6",  value: "a" },
      { label: "y = 7",  value: "b" },
      { label: "y = 12", value: "c" },
      { label: "y = 4",  value: "d" },
    ],
    correct: "a",
  },
  {
    id:3,
    title: "The angles of a triangle are in the ratio 2 : 3 : 4. What is the measure of the largest angle?",
    options: [
      { label: "40°",  value: "a" },
      { label: "60°",  value: "b" },
      { label: "80°",  value: "c" },
      { label: "100°", value: "d" },
    ],
    correct: "c",
  },
];


