import React, { FC, useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useQuizStore } from '@/store/quiz-store';
import AssignmentCompleted from './AssignmentCompleted';
import { ArrowLeft2 } from 'iconsax-react';

interface QuestionCardProp {
    id: string;
    questionTitle: string;
    currentIndex: number;
    totalQuestions: number;
    onPrevious: () => void;
    onNext: () => void;
    onFinish: () => void;
    completed: boolean
    questionType: "MULTIPLE_CHOICE" | "SHORT_ANSWER" | "FILE_UPLOAD";
    solution?: boolean
}

const TheoryQuestionCard: FC<QuestionCardProp> = ({
    questionTitle,
    onNext,
    currentIndex,
    totalQuestions,
    id,
    onFinish,
    onPrevious,
    completed,
    questionType,
    solution
}) => {

    const { submissions, upsertSubmission } = useQuizStore();

    const submission = submissions.find((s) => s.questionId === id);
    const answeredText = questionType === "SHORT_ANSWER" ? submission?.answerText || "" : "";

    const [answerText, setAnswerText] = useState(answeredText);

    // Preload existing answerText if present
    useEffect(() => {
        const existing = submissions.find((s) => s.questionId === id)?.answerText;
        if (existing !== undefined) {
            setAnswerText(existing);
        }
    }, [id, submissions]);

    // Update store whenever answerText changes
    useEffect(() => {
        if (answerText !== undefined) {
            upsertSubmission({ 
                questionId: id, 
                questionType: "SHORT_ANSWER", 
                answerText 
            });
        }
    }, [answerText, id, upsertSubmission]);

    const isLast = currentIndex === totalQuestions - 1;
    const allAnswered = submissions.length >= totalQuestions;

    const saveAndNext = () => {
        console.log(answerText);
        // Update store with final answer
        upsertSubmission({ 
            questionId: id, 
            questionType: "SHORT_ANSWER", 
            answerText 
        });
        onNext();
    };

    const saveAndFinish = async () => {
        console.log(answerText);
        
        // Update store with final answer
        upsertSubmission({ 
            questionId: id, 
            questionType: "SHORT_ANSWER", 
            answerText 
        });
        
 
            onFinish();
   
    };

    return (
        <div className={`w-full ${completed ? "bg-transparent" : "bg-background"} rounded-[25px] px-7 pt-[23px] pb-[43px] flex flex-col gap-4`}>
            <h2>{questionTitle}</h2>
            <main className="flex flex-col gap-[15px]">
                <textarea 
                    disabled={solution} 
                    value={answerText} 
                    onChange={(e) => setAnswerText(e.target.value)} 
                    placeholder='Type out your answer' 
                    className='w-full px-5 pt-[22px] text-[#0E3147] font-medium text-sm min-h-[371px] rounded-[25px] bg-[#F2F5F8] placeholder:text-grey-400 placeholder:text-xs placeholder:italic' 
                />
            </main>
            <footer className="mt-3 flex flex-col gap-3">
                <p className="text-center text-base font-medium">{currentIndex + 1}/{totalQuestions}</p>
                <div className="flex flex-col sm:flex-row-reverse gap-2 justify-center">
                    {!isLast ? (
                        <Button
                            onClick={saveAndNext}
                            disabled={!answerText.trim()}
                            className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
                        >
                            Next Question
                        </Button>
                    ) : (
                        <Button
                            onClick={saveAndFinish}
                            disabled={!allAnswered || !answerText.trim()}
                            className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
                        >
                            Finish
                        </Button>
                    )}
                    <Button
                        onClick={onPrevious}
                        disabled={currentIndex === 0}
                        className="flex items-center gap-2 border border-[#094989] bg-background sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
                    >
                        <ArrowLeft2 size={16} color="#094989" />
                        <span className="text-[#094989] text-base">Previous Question</span>
                    </Button>
                </div>
            </footer>
            {completed && (
                <div className="absolute backdrop-blur-lg sm:backdrop-blur-sm inset-0 flex flex-col justify-center items-center sm:rounded-[25px] w-full sm:min-w-[522px]">
                    <AssignmentCompleted questionType="MULTIPLE_CHOICE" />
                </div>
            )}
        </div>
    )
}

export default TheoryQuestionCard