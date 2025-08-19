import { getShiftsByBranchId } from "@/actions/settings/Shifts";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { MailWarning } from "lucide-react";
import { ShiftChangeForm } from "./ShiftChangeForm";
import { ReactNode } from "react";

export async function ShiftChangeDialog({ userId }: { userId: string }) {
  const shifts = await getShiftsByBranchId(userId);

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Shift Change</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Shift Change</AlertDialogTitle>
          <AlertDialogDescription className="">
            <Alert className="bg-yellow-950">
              <MailWarning className="h-4 w-4 text-yellow-400" />
              <AlertTitle className="text-yellow-400">Warning</AlertTitle>
              <AlertDescription className="text-yellow-400">
                Modifying these settings affects Employee Attendance. Ensure
                proper authorization before proceeding. Changes may impact
                payroll, attendance, and other HR functions.
              </AlertDescription>
            </Alert>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <ShiftChangeForm 
        shifts={shifts}
        footer={Footer} userId={userId} />
      </AlertDialogContent>
    </AlertDialog>
  );
}

function Footer({children}:{children:ReactNode}){
    return(
        <div className="flex w-full items-center justify-end">
            <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction asChild>
                    {children}
                </AlertDialogAction>
            </AlertDialogFooter>
        </div>
    )
}
