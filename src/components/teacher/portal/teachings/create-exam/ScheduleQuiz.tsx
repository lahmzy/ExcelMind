"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { QuizFormType } from "./ExamMain";
import FormButton from "@/components/form/FormButton";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ScheduleQuiz = () => {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("12:00");
  const [open, setOpen] = useState(false);
  const form = useFormContext<QuizFormType>();
  const [isDraft, setIsDraft] = useState(false);

  function onDateSelect(date: Date | undefined) {
    if (!date) return;
    setDate(date);
    updateDateTime(date, time);
  }

  function onTimeChange(newTime: string) {
    setTime(newTime);
    if (date) {
      updateDateTime(date, newTime);
    }
  }

  function updateDateTime(selectedDate: Date, selectedTime: string) {
    const [hours, minutes] = selectedTime.split(':').map(Number);
    const dateWithTime = new Date(selectedDate);
    dateWithTime.setHours(hours, minutes, 0, 0);
    form.setValue("dueDate", dateWithTime);
  }

  function onSave() {
    form.setValue("isDraft", isDraft);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="shadow-none bg-transparent text-white font-medium text-sm">
          Schedule
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Schedule Quiz</DialogTitle>
          <DialogDescription>
            Configure when you want to schedule this quiz.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="draft"
              checked={isDraft}
              onCheckedChange={(checked) => setIsDraft(checked as boolean)}
            />
            <Label htmlFor="draft">Save as draft</Label>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="dueDate">Due Date</Label>
            <div className="flex gap-3">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(selectedDate) => {
                      if (selectedDate) onDateSelect(selectedDate);
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="dueTime">Due Time</Label>
            <Input
              id="dueTime"
              type="time"
              value={time}
              onChange={(e) => onTimeChange(e.target.value)}
              className="w-full"
            />
          </div>

          <FormButton
            type="button"
            onClick={onSave}
            className="w-full bg-primary-blue-300 text-white mt-4"
          >
            Save
          </FormButton>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ScheduleQuiz;
