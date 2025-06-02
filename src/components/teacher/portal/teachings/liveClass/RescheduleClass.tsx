import FormButton from "@/components/form/FormButton";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import moment from "moment";
import React from "react";

const RescheduleClass = () => {
  const [date, setDate] = React.useState<Date>(new Date());
  return (
    <Card className="shadow-none border-none">
      <CardHeader>
        <CardTitle className="font-bold text-base text-[#000]">Reschedule Class</CardTitle>
      </CardHeader>
      <CardContent className=" px-0">
        <Calendar
          mode="single"
          selected={date ? new Date(date) : undefined}
          onSelect={(selectedDate) => {
            if (selectedDate) {
              setDate(selectedDate);
            }
          }}
          initialFocus
        />
        <div className="space-y-4 px-4">
          <div className="px-4 py-3 bg-grey-100 rounded-[5px]">
            <p className="font-medium text-xs text-black">{moment(date).format("dddd, MMMM YYYY")}</p>
          </div>
          <div className=" bg-grey-100 rounded-[5px]">
            <Select value="8:00AM - 8:40AM" onValueChange={(value) => console.log(value)}>
              <SelectTrigger className="bg-transparent text-xs font-medium text-black">
                <SelectValue defaultValue="8:00AM - 8:40AM" className=" " />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="8:00AM - 8:40AM">8:00AM - 8:40AM</SelectItem>
                <SelectItem value="09:00AM - 09:40AM">09:00AM - 09:40AM</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
      <Separator />
      <CardFooter className="flex justify-end py-2">
        <Button className="h-auto font-medium text-[#094989] py-2.5 px-4 border-none bg-transparent rounded-[5px]">Cancel</Button>
        <FormButton className="w-fit h-auto py-2.5">Save</FormButton>
      </CardFooter>
    </Card>
  );
};

export default RescheduleClass;
