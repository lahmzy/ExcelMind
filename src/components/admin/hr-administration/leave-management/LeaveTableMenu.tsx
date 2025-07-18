import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { More } from "iconsax-react";
import { useRouter } from "next/navigation";
import LeaveAction from "./LeaveAction";
import StaffLeaveHistory from "./StaffLeaveHistory";

export function LeaveTableMenu({ id }: { id: string }) {
  const router = useRouter();
  return (
    <Dialog>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">
            <More className="rotate-45" size={20} color="#292D32" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="start">
          <DropdownMenuItem>
            <LeaveAction id={id} isApproval />
          </DropdownMenuItem>
          <DropdownMenuItem>
            <LeaveAction id={id} />
          </DropdownMenuItem>
          <DropdownMenuItem>
            <StaffLeaveHistory />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Dialog>
  );
}
