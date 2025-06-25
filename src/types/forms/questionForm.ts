import { z } from "zod";

export const QuestionForm = z.object({
  correctAnswer: z
    .object({
      id: z.string(),
      text: z.string(),
    })
    .nullish(),
  mediaType: z.enum(["AUDIO", "DOCUMENT", "IMAGE", "VIDEO"]).optional(),
  mediaUrl: z.string().optional(),
  medialFile: typeof window === "undefined" ? z.any() : z.instanceof(File).nullish(),
  question: z.string().min(1, "Question is required"),
  questionType: z.enum(["ESSAY", "MIXED", "MULTIPLE_CHOICE", "SHORT_ANSWER"]),
  options: z
    .array(
      z.object({
        id: z.string(),
        text: z.string(),
      }),
    )
    .nullish(),
});

export type QuestionFormType = z.infer<typeof QuestionForm>;
