import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Messages1 } from "iconsax-react";

function EmptyState() {
  return (
    <div className="flex flex-col justify-center items-center space-y-1 pt-[41px] pb-[57px]">
      <Messages1 size={24} color="#094989" />
      <p className="font-bold text-sm text-center text-grey-400 tracking-[0%]">No Message</p>
    </div>
  );
}
const Messages = () => {
  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4 space-y-0">
        <div className="flex gap-2">
          <CardTitle className="font-bold text-black tracking-[0%] text-base">Messages</CardTitle>
          <Badge className="rounded-[8px] py-1 px-2 bg-primary-blue-300 flex items-center justify-center">0</Badge>
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="p-0">
        <EmptyState />
      </CardContent>
    </Card>
  );
};

export default Messages;
